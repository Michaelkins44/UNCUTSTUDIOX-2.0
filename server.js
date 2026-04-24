import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const root = __dirname;
const port = Number(process.env.PORT || 5500);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function safeResolve(urlPath) {
  const cleaned = decodeURIComponent(urlPath.split("?")[0] || "/");
  const reqPath = cleaned === "/" ? "/index.html" : cleaned;
  const resolved = path.normalize(path.join(root, reqPath));
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

const server = http.createServer((req, res) => {
  const target = safeResolve(req.url || "/");
  if (!target) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  fs.stat(target, (err, stat) => {
    if (!err && stat.isDirectory()) {
      const indexFile = path.join(target, "index.html");
      fs.readFile(indexFile, (e2, buf) => {
        if (e2) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": mime[".html"] });
        res.end(buf);
      });
      return;
    }

    fs.readFile(target, (e2, buf) => {
      if (e2) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      const ext = path.extname(target).toLowerCase();
      let contentType = mime[ext] || "application/octet-stream";
      if (ext === ".pdf") contentType = "application/pdf";
      res.writeHead(200, {
        "Content-Type": contentType,
        ...(ext === ".pdf" ? { "Content-Disposition": "inline" } : null),
        "Cache-Control": "no-cache",
      });
      res.end(buf);
    });
  });
});

server.listen(port, "0.0.0.0", () => {
  // eslint-disable-next-line no-console
  console.log(`UNCUTSTUDIOX running (PC)  → http://127.0.0.1:${port}`);
  const ifaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(ifaces)) {
    for (const addr of ifaces[name] || []) {
      if (addr && addr.family === "IPv4" && !addr.internal) ips.push(addr.address);
    }
  }
  if (ips.length) {
    for (const ip of ips) console.log(`UNCUTSTUDIOX running (Phone) → http://${ip}:${port}`);
  } else {
    console.log("No LAN IP found. Connect to Wi‑Fi to open on your phone.");
  }
});

