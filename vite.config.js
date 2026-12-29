import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MIME_TYPES = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const PREFIXES = [
  "/uploads/themes/emberdash-kitchen/assets/",
  "/assets/",
];

function serveLocalAssetsPlugin() {
  const assetsRoot = path.resolve(__dirname, "assets");
  const handler = (req, res, next) => {
    const reqUrl = (req.url || "").split("?")[0];
    const prefix = PREFIXES.find((p) => reqUrl.startsWith(p));
    if (!prefix) return next();
    const rel = decodeURIComponent(reqUrl.slice(prefix.length));
    const filePath = path.resolve(assetsRoot, rel);
    if (!filePath.startsWith(assetsRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return next();
    }
    const ext = path.extname(filePath).toLowerCase();
    res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
    res.setHeader("Cache-Control", "no-store");
    fs.createReadStream(filePath).pipe(res);
  };

  return {
    name: "serve-local-theme-assets",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
    closeBundle() {
      const distAssets = path.resolve(__dirname, "dist", "assets");
      if (fs.existsSync(assetsRoot)) {
        fs.mkdirSync(distAssets, { recursive: true });
        fs.cpSync(assetsRoot, distAssets, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), react(), serveLocalAssetsPlugin()],
  define: {
    "process.env.NEXT_PUBLIC_THEME_ASSET_BASE": JSON.stringify("/uploads/themes"),
  },
  resolve: {
    alias: [
      {
        find: /^(\.\.\/)+lib\/emberDashAssets$/,
        replacement: path.resolve(__dirname, "lib/emberDashAssets.ts"),
      },
      {
        find: /^(\.\.\/)+lib\/websiteIcons$/,
        replacement: path.resolve(__dirname, "lib/websiteIcons.tsx"),
      },
      {
        find: /^(\.\.\/)+lib\/socialPlatforms$/,
        replacement: path.resolve(__dirname, "lib/socialPlatforms.ts"),
      },
    ],
  },
});
