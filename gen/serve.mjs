import { createServer } from "http";
import { readFile, stat } from "fs/promises";
import { extname, join, resolve } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, "..");
const webDir = resolve(__dirname, "../web");

// MIME types for different file extensions
const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
};

// Get MIME type for file extension
function getMimeType(filePath) {
  const ext = extname(filePath).toLowerCase();
  return mimeTypes[ext] || "application/octet-stream";
}

// Serve static files
async function serveStatic(req, res) {
  try {
    // Parse URL and get file path
    const url = new URL(req.url, `http://${req.headers.host}`);
    let filePath = url.pathname;

    // Default to index.html for root path
    if (filePath === "/") {
      filePath = "/01-01.html"; // Default to first holiday
    }

    // Remove leading slash and resolve path
    const safePath = filePath.slice(1);
    const fullPath = resolve(webDir, safePath);

    // Security check: ensure the file is within the web directory
    if (!fullPath.startsWith(webDir)) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      res.end("Forbidden");
      return;
    }

    // Check if file exists
    try {
      const stats = await stat(fullPath);
      if (!stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
        return;
      }
    } catch (error) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
      return;
    }

    // Read and serve the file
    const content = await readFile(fullPath);
    const mimeType = getMimeType(fullPath);

    res.writeHead(200, {
      "Content-Type": mimeType,
      "Content-Length": content.length,
      "Cache-Control": "public, max-age=3600", // Cache for 1 hour
    });
    res.end(content);
  } catch (error) {
    console.error("Error serving file:", error);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Internal Server Error");
  }
}

// Create and start server
const port = process.env.PORT || 3000;
const server = createServer(serveStatic);

server.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
  console.log(`📁 Serving files from: ${webDir}`);
  console.log(`🌍 Open http://localhost:${port} to view the holidays!`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n👋 Shutting down server...");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});
