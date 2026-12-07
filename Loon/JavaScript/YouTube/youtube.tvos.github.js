// Opt-in public diagnostic uploader. No raw URL, headers, body or token in reports.
(function () {
  const key = "KINAX.YT.TV.GH.v1";
  const args = typeof $argument === "object" && $argument ? $argument : {};
  let done = false;
  function finish() { if (!done) { done = true; $done({}); } }
  function read() {
    try { const x = JSON.parse($persistentStore.read(key) || "[]"); return Array.isArray(x) ? x : []; } catch (_) { return []; }
  }
  function write(x) { return $persistentStore.write(JSON.stringify(x.slice(-120)), key); }
  try {
    if (args.upload !== true && args.upload !== "true") return finish();
    if (typeof $request !== "undefined" && $request && $request.url) {
      const u = String($request.url);
      const a = /^https:\/\/(youtubei(?:-att)?\.googleapis\.com)\/youtubei\/v1\/(player\/ad_break|player|get_watch|next|browse|config|log_event)(?:\?|$)/i.exec(u);
      const m = /^https?:\/\/[\w-]+\.googlevideo\.com\/initplayback(?:\?|$)/i.exec(u);
      if (!a && !m) return finish();
      const e = {t: new Date().toISOString(), host: a ? a[1].toLowerCase() : "googlevideo.com", endpoint: a ? a[2].toLowerCase() : "initplayback", phase: "request"};
      if (m) { e.oad = /[?&]oad(?:=|&|$)/.test(u); e.ack = /[?&]ack(?:=|&|$)/.test(u); }
      if (typeof $response !== "undefined" && $response) {
        e.phase = "response";
        e.status = Number($response.status || $response.statusCode) || 0;
        const b = $response.body;
        e.bytes = b && typeof b.byteLength === "number" ? b.byteLength : null;
      }
      const q = read(); q.push(e); write(q); return finish();
    }
    const token = String(args.token || "").trim();
    if (!/^github_pat_[A-Za-z0-9_]+$/.test(token)) return finish();
    const batch = read().slice(0, 60);
    if (!batch.length) return finish();
    // Only approved, fixed GitHub destination. No redirects requested.
    $httpClient.post({
      url: "https://api.github.com/repos/kinaxng/scripts/issues/1/comments",
      headers: {Authorization: "Bearer " + token, "User-Agent": "KINAX-tvOS-diagnostics", Accept: "application/vnd.github+json", "Content-Type": "application/json"},
      body: JSON.stringify({body: "tvOS diagnostics (UTC, redacted)\n\n" + batch.map(e => JSON.stringify(e)).join("\n")}),
      timeout: 10
    }, function (err, response) {
      try {
        if (!err && Number(response.status || response.statusCode) === 201) {
          const q = read();
          for (const e of batch) {
            const i = q.findIndex(v => JSON.stringify(v) === JSON.stringify(e));
            if (i >= 0) q.splice(i, 1);
          }
          write(q);
        }
      } catch (_) {} finally { finish(); }
    });
  } catch (_) { finish(); }
})();
