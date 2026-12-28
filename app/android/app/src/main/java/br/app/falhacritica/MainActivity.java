package br.app.falhacritica;

import android.net.Uri;
import android.net.http.HttpResponseCache;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Falha Crítica para Android.
 * A página roda em https://localhost (o Firebase já aceita), então a conta e os dados são os mesmos do site.
 * Cada arquivo vem primeiro do falhacritica.app.br (sempre a versão mais nova; o que não mudou sai do cache do Android);
 * sem internet, usa o que ficou guardado e, por último, a cópia do site que vem dentro do app.
 */
public class MainActivity extends BridgeActivity {

    private static final String REMOTO = "https://falhacritica.app.br";
    private JSONArray ajustes;
    private final Baixador baixador = new Baixador(u -> (HttpURLConnection) u.openConnection());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // o app não usa service worker: apaga o que tiver ficado registrado antes de abrir a página
        apagar(new File(getDataDir(), "app_webview/Default/Service Worker"));
        registerPlugin(AtualizadorPlugin.class); // atualizar o app por dentro dele
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        try {
            HttpResponseCache.install(new File(getCacheDir(), "site"), 150L * 1024 * 1024);
        } catch (Exception ignored) {}
        try (InputStream in = getAssets().open("public/ajustes-app.json")) {
            ajustes = new JSONObject(new String(Baixador.ler(in), StandardCharsets.UTF_8)).getJSONArray("itens");
        } catch (Exception e) {
            ajustes = new JSONArray();
        }
        bridge.setWebViewClient(new BridgeWebViewClient(bridge) {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                WebResourceResponse r = doSite(request);
                return r != null ? r : super.shouldInterceptRequest(view, request);
            }
        });
        // botão voltar do celular: o site decide (fecha a janela aberta, volta para a tela ou aba anterior);
        // só na tela inicial o app vai para segundo plano (sem fechar, como o botão de início)
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                voltar();
            }
        });
    }

    private boolean voltando = false;

    private void voltar() {
        final WebView w = bridge != null ? bridge.getWebView() : null;
        if (w == null) { moveTaskToBack(true); return; }
        if (voltando) return; // um toque de cada vez
        voltando = true;
        w.evaluateJavascript(
            "(function(){try{if(typeof window.FC_VOLTAR!=='function')return 'sem';return window.FC_VOLTAR()?'ok':'fim'}catch(e){return 'sem'}})()",
            res -> {
                voltando = false;
                String r = res == null ? "" : res.replace("\"", "");
                if ("ok".equals(r)) return;
                if (!"fim".equals(r) && w.canGoBack()) { w.goBack(); return; }
                moveTaskToBack(true);
            });
    }

    @Override
    public void onPause() {
        super.onPause();
        HttpResponseCache c = HttpResponseCache.getInstalled();
        if (c != null) c.flush();
    }

    private WebResourceResponse doSite(WebResourceRequest req) {
        Uri u = req.getUrl();
        if (!"GET".equals(req.getMethod()) || !"localhost".equals(u.getHost())) return null;
        String p = u.getPath() == null ? "/" : u.getPath();
        if (p.startsWith("/_capacitor_") || p.equals("/app-nativo.js") || p.equals("/ajustes-app.json") || p.contains("..")) return null;
        if (p.equals("/") || p.isEmpty()) p = "/index.html";
        boolean ix = p.equals("/index.html");
        String alvo = REMOTO + p + (u.getQuery() != null ? "?" + u.getEncodedQuery() : "");
        Baixador.Arquivo a = baixador.buscar(alvo, ix ? 5000 : 10000);
        if (a == null) return null; // usa a cópia que vem no app
        byte[] corpo = a.corpo;
        String tipo = a.tipo;
        if (ix) corpo = ajustar(new String(corpo, StandardCharsets.UTF_8)).getBytes(StandardCharsets.UTF_8);
        String mime = tipo != null ? tipo.split(";")[0].trim() : "application/octet-stream";
        String enc = tipo != null && tipo.toLowerCase().contains("charset=") ? tipo.substring(tipo.toLowerCase().indexOf("charset=") + 8).trim() : (mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json") ? "UTF-8" : null);
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-cache");
        return new WebResourceResponse(mime, enc, 200, "OK", h, new ByteArrayInputStream(corpo));
    }

    private String ajustar(String html) {
        for (int i = 0; i < ajustes.length(); i++) {
            try {
                JSONArray a = ajustes.getJSONArray(i);
                String de = a.getString(0), para = a.getString(1);
                if (!html.contains(de)) continue;
                if (a.optBoolean(2)) html = html.replace(de, para);
                else {
                    int k = html.indexOf(de);
                    html = html.substring(0, k) + para + html.substring(k + de.length());
                }
            } catch (Exception ignored) {}
        }
        return html;
    }

    private static void apagar(File f) {
        try {
            File[] fs = f.listFiles();
            if (fs != null) for (File x : fs) apagar(x);
            f.delete();
        } catch (Exception ignored) {}
    }
}
