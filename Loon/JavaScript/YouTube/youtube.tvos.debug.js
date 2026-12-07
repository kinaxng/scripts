// KINAX YouTube tvOS playback diagnostics v0.1.0
// Read-only. No network, persistence, full URLs, header values, or bodies logged.
(function () {
  try {
    const url = String($request.url || "");
    const api = /^https:\/\/(youtubei(?:-att)?\.googleapis\.com)\/youtubei\/v1\/(player\/ad_break|player|get_watch|next|browse|config|log_event)(?:\?|$)/i.exec(url);
    const media = /^https?:\/\/[\w-]+\.googlevideo\.com\/(initplayback|videoplayback)(?:\?|$)/i.exec(url);
    if (api || media) {
      const entry = { time: new Date().toISOString(), host: api ? api[1] : "googlevideo.com", endpoint: api ? api[2] : media[1] };
      if (media) {
        entry.oad = /[?&]oad(?:=|&|$)/.test(url);
        entry.ack = /[?&]ack(?:=|&|$)/.test(url);
        // videoplayback is intentionally not hooked by the plugin.
      }
      if (typeof $response !== "undefined") {
        entry.phase = "response";
        entry.status = Number($response.status || $response.statusCode) || 0;
        const b = $response.body;
        entry.bytes = b && typeof b.byteLength === "number" ? b.byteLength : null;
      } else entry.phase = "request";
      console.log("[YT-TV-DIAG] " + JSON.stringify(entry));
    }
  } catch (_) {
    console.log("[YT-TV-DIAG] diagnostic error");
  } finally { $done({}); }
})();
