package br.app.falhacritica;

import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

/**
 * Atualiza o app por dentro dele.
 * O site publica baixar/versao-android.json ({versionCode, versionName, apk, novidades});
 * se lá tiver uma versão maior que a instalada, o app baixa o APK do site e abre o instalador do Android.
 */
@CapacitorPlugin(name = "Atualizador")
public class AtualizadorPlugin extends Plugin {

    private static final String SITE = "https://falhacritica.app.br";
    private File baixado;

    private PackageInfo instalado() throws Exception {
        return getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
    }

    private static long codigo(PackageInfo p) {
        return Build.VERSION.SDK_INT >= 28 ? p.getLongVersionCode() : p.versionCode;
    }

    /** Confere no site se há versão nova. */
    @PluginMethod
    public void verificar(PluginCall call) {
        new Thread(() -> {
            try {
                PackageInfo p = instalado();
                JSObject r = new JSObject();
                r.put("versionCode", codigo(p));
                r.put("versionName", p.versionName);
                HttpURLConnection c = (HttpURLConnection) new URL(BuildConfig.FONTE_VERSAO + "?t=" + System.currentTimeMillis()).openConnection();
                c.setUseCaches(false);
                c.setConnectTimeout(8000);
                c.setReadTimeout(15000);
                if (c.getResponseCode() != 200) { c.disconnect(); call.resolve(r); return; }
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                try (InputStream in = c.getInputStream()) { copiar(in, o, -1); }
                c.disconnect();
                JSONObject j = new JSONObject(new String(o.toByteArray(), StandardCharsets.UTF_8));
                long novo = j.optLong("versionCode", 0);
                r.put("novoCode", novo);
                r.put("novoNome", j.optString("versionName", ""));
                r.put("novidades", j.optString("novidades", ""));
                r.put("tamanho", j.optLong("tamanho", 0));
                r.put("temNova", novo > codigo(p) && !j.optString("apk", "").isEmpty());
                call.resolve(r);
            } catch (Exception e) {
                call.reject("Não foi possível conferir a versão", e);
            }
        }).start();
    }

    /** Baixa o APK novo (avisando o progresso) e abre o instalador do Android. */
    @PluginMethod
    public void atualizar(PluginCall call) {
        new Thread(() -> {
            HttpURLConnection c = null;
            try {
                HttpURLConnection v = (HttpURLConnection) new URL(BuildConfig.FONTE_VERSAO + "?t=" + System.currentTimeMillis()).openConnection();
                v.setUseCaches(false);
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                try (InputStream in = v.getInputStream()) { copiar(in, o, -1); }
                v.disconnect();
                JSONObject j = new JSONObject(new String(o.toByteArray(), StandardCharsets.UTF_8));
                String apk = j.getString("apk");
                URL u = apk.startsWith("http") ? new URL(apk) : new URL(SITE + (apk.startsWith("/") ? "" : "/") + apk);
                if (!"https".equals(u.getProtocol())) throw new Exception("endereço sem https");

                File pasta = new File(getContext().getCacheDir(), "atualizacao");
                pasta.mkdirs();
                File f = new File(pasta, "FalhaCritica.apk");
                f.delete();
                c = (HttpURLConnection) u.openConnection();
                c.setUseCaches(false);
                c.setConnectTimeout(15000);
                c.setReadTimeout(30000);
                c.setInstanceFollowRedirects(true);
                if (c.getResponseCode() != 200) throw new Exception("download respondeu " + c.getResponseCode());
                long total = c.getContentLengthLong();
                try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(f)) { copiar(in, out, total); }

                // confere que é mesmo o app do Falha Crítica e mais novo (a assinatura o próprio Android confere)
                PackageInfo pi = getContext().getPackageManager().getPackageArchiveInfo(f.getAbsolutePath(), 0);
                if (pi == null || !getContext().getPackageName().equals(pi.packageName)) throw new Exception("o arquivo baixado não é o app");
                if (codigo(pi) < codigo(instalado())) throw new Exception("o arquivo baixado é mais antigo");
                baixado = f;
                getActivity().runOnUiThread(() -> instalarOuPedir(call));
            } catch (Exception e) {
                call.reject("Não foi possível baixar a atualização: " + e.getMessage(), e);
            } finally {
                if (c != null) c.disconnect();
            }
        }).start();
    }

    /** Abre de novo o instalador com o APK já baixado (se a pessoa fechou sem instalar). */
    @PluginMethod
    public void instalar(PluginCall call) {
        if (baixado == null || !baixado.exists()) { call.reject("nada baixado", "SEM_ARQUIVO"); return; }
        getActivity().runOnUiThread(() -> instalarOuPedir(call));
    }

    private void instalarOuPedir(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 26 && !getContext().getPackageManager().canRequestPackageInstalls()) {
            // primeira vez: o Android pede para permitir instalar apps vindos do Falha Crítica
            notifyListeners("permissao", new JSObject());
            Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getContext().getPackageName()));
            startActivityForResult(call, i, "voltouDaPermissao");
            return;
        }
        abrirInstalador(call);
    }

    @ActivityCallback
    private void voltouDaPermissao(PluginCall call, ActivityResult r) {
        if (call == null) return;
        if (Build.VERSION.SDK_INT >= 26 && !getContext().getPackageManager().canRequestPackageInstalls()) {
            call.reject("permissao", "PERMISSAO");
            return;
        }
        abrirInstalador(call);
    }

    private void abrirInstalador(PluginCall call) {
        try {
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", baixado);
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(uri, "application/vnd.android.package-archive");
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject("Não foi possível abrir o instalador", e);
        }
    }

    private void copiar(InputStream in, OutputStream out, long total) throws java.io.IOException {
        byte[] b = new byte[65536];
        long feito = 0;
        int n, ultimo = -1;
        while ((n = in.read(b)) > 0) {
            out.write(b, 0, n);
            feito += n;
            if (total > 0) {
                int pct = (int) (feito * 100 / total);
                if (pct != ultimo) {
                    ultimo = pct;
                    JSObject p = new JSObject();
                    p.put("pct", pct);
                    notifyListeners("progresso", p);
                }
            }
        }
    }
}
