
import express from "express";
import path from "node:path";

const app = express();
const distPath = path.resolve("dist");

// Cache hashed JavaScript, CSS and other assets for one year
app.use(
  "/assets",
  express.static(path.join(distPath, "assets"), {
    maxAge: "1y",
    immutable: true,
  })
);

// Do not cache HTML pages
app.use(
  express.static(distPath, {
    setHeaders(res, filePath) {
      if (filePath.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache");
      }
    },
  })
);

// Support React Router routes
app.use((req, res) => {
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(4000, () => {
  console.log("Server running at http://localhost:4000");
});
