package com.bananastudiox.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.util.Log;
import android.webkit.CookieManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private WebView webView;
    private ServerSocket assetServer;
    private final ExecutorService pool = Executors.newCachedThreadPool();
    private ValueCallback<Uri[]> filePathCallback;
    private static final int REQ_FILE = 1001;
    private SpeechRecognizer speechRecognizer;
    private TextToSpeech tts;
    private String pendingSpeech = null;
    private boolean ttsReady = false;
    private boolean pendingVoiceStart = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_NO_CACHE);
        ws.setJavaScriptCanOpenWindowsAutomatically(true);
        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= 21) {
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        webView.addJavascriptInterface(new Bridge(), "AndroidBridge");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String scheme = u.getScheme();
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    if ("127.0.0.1".equals(u.getHost())) return false;
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                    return true;
                }
                return false;
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                String[] accept = params.getAcceptTypes();
                i.setType((accept != null && accept.length > 0) ? accept[0] : "*/*");
                if (accept != null && accept.length > 1) i.putExtra(Intent.EXTRA_MIME_TYPES, accept);
                try {
                    startActivityForResult(Intent.createChooser(i, "Choose file"), REQ_FILE);
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
            @Override
            public boolean onConsoleMessage(ConsoleMessage cm) {
                Log.d("BXWeb", cm.message());
                return true;
            }
            @Override
            public void onPermissionRequest(final android.webkit.PermissionRequest request) {
                runOnUiThread(() -> {
                    try { request.grant(request.getResources()); }
                    catch (Exception ignored) { request.deny(); }
                });
            }
        });

        if (Build.VERSION.SDK_INT <= 28 &&
                checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, 200);
        }
        if (Build.VERSION.SDK_INT >= 33 &&
                checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 201);
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 202);
        }
        initTts();
        startAssetServer();
    }

    private void initTts() {
        try {
            tts = new TextToSpeech(this, status -> {
                if (status == TextToSpeech.SUCCESS) {
                    ttsReady = true;
                    int r = tts.setLanguage(Locale.US);
                    if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                        tts.setLanguage(Locale.getDefault());
                    }
                    if (pendingSpeech != null) {
                        String s = pendingSpeech;
                        pendingSpeech = null;
                        speakNow(s);
                    }
                }
            });
        } catch (Exception ignored) {}
    }

    private void speakNow(final String text) {
        if (tts == null || !ttsReady) { pendingSpeech = text; return; }
        runOnUiThread(() -> {
            try {
                js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("speaking") + ");");
                tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
                    @Override public void onStart(String id) {}
                    @Override public void onDone(String id) {
                        js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
                    }
                    @Override public void onError(String id) {
                        js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
                    }
                });
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "bxvoice");
            } catch (Exception e) {
                js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
            }
        });
    }

    private void startVoiceNow() {
        runOnUiThread(() -> {
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                pendingVoiceStart = true;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 202);
                return;
            }
            try {
                if (tts != null) tts.stop();
                if (speechRecognizer == null) {
                    speechRecognizer = SpeechRecognizer.createSpeechRecognizer(MainActivity.this);
                    speechRecognizer.setRecognitionListener(new RecognitionListener() {
                        @Override public void onReadyForSpeech(Bundle p) {}
                        @Override public void onBeginningOfSpeech() {}
                        @Override public void onRmsChanged(float rms) {}
                        @Override public void onBufferReceived(byte[] b) {}
                        @Override public void onEndOfSpeech() {
                            js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
                        }
                        @Override public void onError(int err) {
                            String msg = err == SpeechRecognizer.ERROR_NO_MATCH ? "Didn't catch that — tap the orb and try again"
                                    : err == SpeechRecognizer.ERROR_AUDIO ? "Microphone unavailable"
                                    : "Voice recognition error " + err;
                            js("window.__nativeVoiceError && window.__nativeVoiceError(" + JSONObject.quote(msg) + ");");
                        }
                        @Override public void onResults(Bundle res) {
                            ArrayList<String> list = res.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                            String text = (list != null && !list.isEmpty()) ? list.get(0) : "";
                            js("window.__nativeVoiceResult && window.__nativeVoiceResult(" + JSONObject.quote(text) + ");");
                        }
                        @Override public void onPartialResults(Bundle p) {}
                        @Override public void onEvent(int t, Bundle p) {}
                    });
                }
                Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-US");
                intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
                js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("listening") + ");");
                speechRecognizer.startListening(intent);
            } catch (Exception e) {
                js("window.__nativeVoiceError && window.__nativeVoiceError(" + JSONObject.quote("Could not start microphone") + ");");
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] grants) {
        super.onRequestPermissionsResult(code, perms, grants);
        if (code == 202 && grants.length > 0 && grants[0] == PackageManager.PERMISSION_GRANTED && pendingVoiceStart) {
            pendingVoiceStart = false;
            startVoiceNow();
        }
    }

    /* Local HTTP server for bundled assets: gives a real origin for localStorage/IndexedDB */
    private void startAssetServer() {
        try {
            // Fixed loopback port keeps a stable origin so localStorage (API keys, settings)
            // and IndexedDB (gallery) persist across app restarts.
            try {
                assetServer = new ServerSocket(18787, 50, InetAddress.getByName("127.0.0.1"));
            } catch (java.io.IOException busy) {
                assetServer = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1"));
            }
            final int port = assetServer.getLocalPort();
            pool.execute(() -> {
                while (!assetServer.isClosed()) {
                    try (Socket s = assetServer.accept()) {
                        s.setSoTimeout(5000);
                        serveAsset(s);
                    } catch (Exception ignored) {}
                }
            });
            webView.loadUrl("http://127.0.0.1:" + port + "/index.html");
        } catch (Exception e) {
            webView.loadUrl("file:///android_asset/index.html");
        }
    }

    private void serveAsset(Socket s) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
        String line = in.readLine();
        if (line == null) return;
        String[] parts = line.split(" ");
        String path = parts.length > 1 ? parts[1] : "/index.html";
        while ((line = in.readLine()) != null && !line.isEmpty()) {}
        if (path.equals("/")) path = "/index.html";
        int q = path.indexOf('?');
        if (q >= 0) path = path.substring(0, q);
        path = path.replaceFirst("^/+", "");
        if (path.contains("..")) {
            sendHTTP(s, 403, "text/plain", "Forbidden".getBytes(StandardCharsets.UTF_8), false);
            return;
        }
        try (InputStream is = getAssets().open(path)) {
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) > 0) bo.write(buf, 0, n);
            sendHTTP(s, 200, mimeOf(path), bo.toByteArray(), false);
        } catch (FileNotFoundException e) {
            sendHTTP(s, 404, "text/plain", "Not found".getBytes(StandardCharsets.UTF_8), false);
        }
    }

    private void sendHTTP(Socket s, int code, String mime, byte[] body, boolean binary) throws Exception {
        OutputStream out = s.getOutputStream();
        String head = "HTTP/1.1 " + code + " " + (code == 200 ? "OK" : "Error") + "\r\n"
                + "Content-Type: " + mime + "\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Cache-Control: no-store\r\n"
                + "Access-Control-Allow-Origin: *\r\n"
                + "Connection: close\r\n\r\n";
        out.write(head.getBytes(StandardCharsets.UTF_8));
        out.write(body);
        out.flush();
    }

    private String mimeOf(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        if (p.endsWith(".html")) return "text/html; charset=utf-8";
        if (p.endsWith(".js")) return "application/javascript; charset=utf-8";
        if (p.endsWith(".json")) return "application/json; charset=utf-8";
        if (p.endsWith(".css")) return "text/css; charset=utf-8";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    private String readAll(InputStream is) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = is.read(buf)) > 0) bo.write(buf, 0, n);
        return new String(bo.toByteArray(), StandardCharsets.UTF_8);
    }

    private void js(final String code) {
        runOnUiThread(() -> webView.evaluateJavascript(code, null));
    }

    private void uiToast(final String msg) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show());
    }

    public class Bridge {
        /* Native HTTP client bypasses WebView CORS restrictions */
        @JavascriptInterface
        public void apiFetch(String id, String url, String method, String headersJson, String body) {
            pool.execute(() -> {
                boolean ok = false;
                String payload = "";
                HttpURLConnection conn = null;
                try {
                    conn = (HttpURLConnection) new URL(url).openConnection();
                    conn.setRequestMethod(method == null ? "GET" : method.toUpperCase(Locale.ROOT));
                    conn.setConnectTimeout(15000);
                    conn.setReadTimeout(180000);
                    conn.setInstanceFollowRedirects(true);
                    if (headersJson != null && !headersJson.isEmpty()) {
                        JSONObject h = new JSONObject(headersJson);
                        Iterator<String> keys = h.keys();
                        while (keys.hasNext()) {
                            String k = keys.next();
                            conn.setRequestProperty(k, h.getString(k));
                        }
                    }
                    if (body != null && !body.isEmpty() && !"GET".equalsIgnoreCase(method)) {
                        conn.setDoOutput(true);
                        try (OutputStream os = conn.getOutputStream()) {
                            os.write(body.getBytes(StandardCharsets.UTF_8));
                        }
                    }
                    int status = conn.getResponseCode();
                    InputStream is = status >= 400 ? conn.getErrorStream() : conn.getInputStream();
                    String ct = conn.getContentType();
                    boolean binary = ct != null && (ct.startsWith("image/") || ct.startsWith("video/") || ct.startsWith("audio/"));
                    JSONObject o = new JSONObject();
                    o.put("status", status);
                    o.put("binary", binary);
                    if (binary && is != null) {
                        ByteArrayOutputStream bo = new ByteArrayOutputStream();
                        byte[] buf = new byte[8192];
                        int n;
                        while ((n = is.read(buf)) > 0) bo.write(buf, 0, n);
                        o.put("base64", Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP));
                        o.put("body", "");
                    } else {
                        o.put("body", is == null ? "" : readAll(is));
                    }
                    payload = o.toString();
                    ok = true;
                } catch (Exception e) {
                    payload = e.getMessage() != null ? e.getMessage() : e.toString();
                } finally {
                    if (conn != null) conn.disconnect();
                }
                final String fpay = payload;
                if (fpay.length() > 180000) {
                    final int chunk = 150000;
                    final int total = (fpay.length() + chunk - 1) / chunk;
                    for (int i = 0; i < total; i++) {
                        final String part = fpay.substring(i * chunk, Math.min(fpay.length(), (i + 1) * chunk));
                        final int idx = i;
                        js("window.__nativeChunk(" + JSONObject.quote(id) + "," + idx + "," + total + "," + JSONObject.quote(part) + ");");
                    }
                } else {
                    js("window.__nativeResolve(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(fpay) + ");");
                }
            });
        }

        @JavascriptInterface
        public String prefGet(String key) {
            try {
                return getSharedPreferences("bx_data", MODE_PRIVATE).getString(key, null);
            } catch (Exception e) { return null; }
        }

        @JavascriptInterface
        public void prefSet(String key, String value) {
            try {
                getSharedPreferences("bx_data", MODE_PRIVATE).edit().putString(key, value).apply();
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void showToast(String msg) { uiToast(msg); }

        @JavascriptInterface
        public void notify(String title, String msg) {
            runOnUiThread(() -> {
                try {
                    NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                    String channel = "banana";
                    if (Build.VERSION.SDK_INT >= 26) {
                        nm.createNotificationChannel(new NotificationChannel(channel, "Banana Studio X", NotificationManager.IMPORTANCE_HIGH));
                    }
                    Notification.Builder b = Build.VERSION.SDK_INT >= 26
                            ? new Notification.Builder(MainActivity.this, channel)
                            : new Notification.Builder(MainActivity.this);
                    Notification n = b.setSmallIcon(R.drawable.ic_launcher_foreground)
                            .setContentTitle(title).setContentText(msg).setAutoCancel(true).build();
                    nm.notify((int) (System.currentTimeMillis() % 100000), n);
                } catch (Exception e) {
                    uiToast(msg);
                }
            });
        }

        @JavascriptInterface
        public void saveImage(String dataUrl, String name) {
            pool.execute(() -> {
                String safe = (name == null || !name.matches("[A-Za-z0-9._-]+")) ? "banana.png" : name;
                try {
                    String[] p = dataUrl.split(",", 2);
                    byte[] bytes = Base64.decode(p.length > 1 ? p[1] : "", Base64.DEFAULT);
                    Bitmap bm = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                    if (bm == null) { uiToast("Could not decode image"); return; }
                    if (Build.VERSION.SDK_INT >= 29) {
                        ContentValues cv = new ContentValues();
                        cv.put(MediaStore.Images.Media.DISPLAY_NAME, safe);
                        cv.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                        cv.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/BananaStudioX");
                        Uri uri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, cv);
                        if (uri != null) {
                            try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                                bm.compress(Bitmap.CompressFormat.PNG, 100, os);
                            }
                        }
                    } else {
                        File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "BananaStudioX");
                        if (!dir.exists()) dir.mkdirs();
                        File f = new File(dir, safe);
                        try (FileOutputStream fos = new FileOutputStream(f)) {
                            bm.compress(Bitmap.CompressFormat.PNG, 100, fos);
                        }
                        sendBroadcast(new Intent(Intent.ACTION_MEDIA_SCANNER_SCAN_FILE, Uri.fromFile(f)));
                    }
                    uiToast("Saved to gallery: " + safe);
                } catch (Exception e) {
                    uiToast("Save failed: " + e.getMessage());
                }
            });
        }

        @JavascriptInterface
        public void shareText(String text) {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, "Share"));
                } catch (Exception e) { uiToast("Share unavailable"); }
            });
        }

        @JavascriptInterface
        public void startVoice() { startVoiceNow(); }

        @JavascriptInterface
        public void stopVoice() {
            runOnUiThread(() -> {
                try { if (speechRecognizer != null) speechRecognizer.stopListening(); } catch (Exception ignored) {}
                js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
            });
        }

        @JavascriptInterface
        public void speak(String text) { speakNow(text == null ? "" : text); }

        @JavascriptInterface
        public void stopSpeak() {
            runOnUiThread(() -> {
                try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
                pendingSpeech = null;
                js("window.__nativeVoiceState && window.__nativeVoiceState(" + JSONObject.quote("idle") + ");");
            });
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE && filePathCallback != null) {
            Uri[] uris = null;
            if (resultCode == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int c = data.getClipData().getItemCount();
                    uris = new Uri[c];
                    for (int i = 0; i < c; i++) uris[i] = data.getClipData().getItemAt(i).getUri();
                } else if (data.getData() != null) {
                    uris = new Uri[]{data.getData()};
                }
            }
            filePathCallback.onReceiveValue(uris);
            filePathCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        webView.evaluateJavascript(
            "(function(){if(window.closeModal&&document.getElementById('modal-bg').classList.contains('open')){window.closeModal();return 'modal';}return 'none';})()",
            v -> { if (v == null || !v.contains("modal")) finish(); }
        );
    }

    @Override
    protected void onDestroy() {
        try { if (assetServer != null) assetServer.close(); } catch (Exception ignored) {}
        try { if (speechRecognizer != null) speechRecognizer.destroy(); } catch (Exception ignored) {}
        try { if (tts != null) tts.shutdown(); } catch (Exception ignored) {}
        pool.shutdownNow();
        super.onDestroy();
    }
}
