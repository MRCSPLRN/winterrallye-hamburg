import http from "http"; import fs from "fs";
const PORT = +process.argv[2] || 8790; const DIST = process.argv[3];
const topics = {}; const files = {}; let n = 0;
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET,POST,PUT,OPTIONS" };
http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
  const parts = u.pathname.split("/").filter(Boolean);
  if (parts[0] === "file") { const f = files[parts[1]]; if (!f) { res.writeHead(404, cors); return res.end(); } res.writeHead(200, { ...cors, "Content-Type": "image/jpeg" }); return res.end(f); }
  if (parts.length === 2 && parts[1] === "json") {
    const list = topics[parts[0]] || []; const since = u.searchParams.get("since") || "all";
    let i = since === "all" ? 0 : list.findIndex(m => m.id === since) + 1;
    res.writeHead(200, { ...cors, "Content-Type": "application/x-ndjson" });
    return res.end(list.slice(i).map(m => JSON.stringify(m)).join("\n") + (list.length > i ? "\n" : ""));
  }
  if (parts.length === 2 && parts[1] === "publish" && req.method === "GET") {
    const id = "m" + (++n); const m = { id, time: Math.floor(Date.now() / 1000), event: "message", topic: parts[0], message: u.searchParams.get("message") || "" };
    (topics[parts[0]] ||= []).push(m); res.writeHead(200, { ...cors, "Content-Type": "application/json" }); return res.end(JSON.stringify(m));
  }
  if (process.env.NOPOST && req.method === "POST") { res.writeHead(403); return res.end(); }
  if (parts.length === 1 && (req.method === "POST" || req.method === "PUT")) {
    const chunks = []; req.on("data", c => chunks.push(c)); req.on("end", () => {
      const body = Buffer.concat(chunks); const id = "m" + (++n);
      const m = { id, time: Math.floor(Date.now() / 1000), event: "message", topic: parts[0] };
      if (req.method === "PUT") { const fn = id + "-" + (req.headers["filename"] || "f"); files[fn] = body; m.message = req.headers["message"] || ""; m.attachment = { name: fn, url: `http://localhost:${PORT}/file/${fn}`, size: body.length }; }
      else m.message = body.toString("utf8");
      (topics[parts[0]] ||= []).push(m);
      res.writeHead(200, { ...cors, "Content-Type": "application/json" }); res.end(JSON.stringify(m));
    }); return;
  }
  if (DIST) { let p = u.pathname === "/" ? "/index.html" : u.pathname; const fp = DIST + p; if (fs.existsSync(fp)) { const ct = p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream"; res.writeHead(200, { "Content-Type": ct }); return res.end(fs.readFileSync(fp)); } }
  res.writeHead(404, cors); res.end();
}).listen(PORT, () => console.log("fake ntfy on", PORT));
