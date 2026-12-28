package br.app.falhacritica;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Busca um arquivo do site usando o cache HTTP do Android (sem nada de Android aqui, para testar no computador).
 * Com internet, pergunta ao site se o arquivo mudou e só baixa de novo se mudou.
 * Se a internet falhar, os próximos arquivos já saem do que está guardado, sem esperar um por um.
 */
final class Baixador {

    interface Abrir {
        HttpURLConnection abrir(URL u) throws IOException;
    }

    static final class Arquivo {
        final byte[] corpo;
        final String tipo;

        Arquivo(byte[] corpo, String tipo) {
            this.corpo = corpo;
            this.tipo = tipo;
        }
    }

    private static final long PAUSA_MS = 20000;
    private final Abrir abrir;
    private volatile long redeRuimAte = 0;

    Baixador(Abrir abrir) {
        this.abrir = abrir;
    }

    /** null: não achou nem no site nem guardado (o app usa a cópia que veio nele). */
    Arquivo buscar(String alvo, int conexaoMs) {
        boolean redeRuim = agora() < redeRuimAte;
        // normal: internet e depois o guardado; logo depois de uma falha: o contrário
        for (boolean daRede : new boolean[] { !redeRuim, redeRuim }) {
            HttpURLConnection c = null;
            try {
                c = abrir.abrir(new URL(alvo));
                c.setUseCaches(true);
                c.setConnectTimeout(conexaoMs);
                c.setReadTimeout(8000); // sinal travado: melhor abrir o que está guardado
                c.setInstanceFollowRedirects(true);
                // "max-age=0" confere com o site e reaproveita o guardado se não mudou.
                // (Não usar "no-cache": o Android ignora o guardado e baixa tudo de novo a cada abertura.)
                c.addRequestProperty("Cache-Control", daRede ? "max-age=0" : "only-if-cached, max-stale=31536000");
                int codigo = c.getResponseCode();
                if (codigo == 200) {
                    byte[] corpo;
                    try (InputStream in = c.getInputStream()) { corpo = ler(in); }
                    if (daRede) redeRuimAte = 0;
                    return new Arquivo(corpo, c.getContentType());
                }
                if (codigo == 404) return null;
            } catch (IOException e) {
                if (daRede) redeRuimAte = agora() + PAUSA_MS;
            } catch (Exception ignored) {
            } finally {
                if (c != null) c.disconnect();
            }
        }
        return null;
    }

    private static long agora() {
        return System.nanoTime() / 1000000;
    }

    static byte[] ler(InputStream in) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[65536];
        int n;
        while ((n = in.read(b)) > 0) o.write(b, 0, n);
        return o.toByteArray();
    }
}
