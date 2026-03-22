const express = require("express");
const cors = require("cors");
const pptxgen = require("pptxgenjs");
const { renderSlide } = require("./templates");
const path = require("path");
const fs = require("fs");
const os = require("os");

const app = express();
const PORT = 3001;
app.use(cors({
  origin: function(origin, callback) {
    // Allow localhost for dev, and any vercel.app domain for production
    const allowed = !origin ||
      origin.includes("localhost") ||
      origin.includes("vercel.app") ||
      (process.env.ALLOWED_ORIGIN && origin === process.env.ALLOWED_ORIGIN);
    callback(null, allowed);
  },
  credentials: true
}));
app.use(express.json({ limit: "4mb" }));

app.get("/health", (req, res) => {
  res.json({ status:"ok", version:"5.0", layouts:15 });
});

app.post("/generate", async (req, res) => {
  const { slides, palette } = req.body;
  if (!slides || !Array.isArray(slides) || !palette) {
    return res.status(400).json({ error:"Missing slides array or palette" });
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "deckforge-"));
  const outputPath = path.join(tmpDir, "output.pptx");

  try {
    const pres = new pptxgen();
    pres.layout = "LAYOUT_16x9";
    pres.title = slides[0]?.title || "Presentation";

    for (const slideData of slides) {
      const slide = pres.addSlide();
      try {
        renderSlide(pres, slide, slideData, palette);
      } catch (err) {
        console.error(`Slide error [${slideData.layout}]:`, err.message);
        // Graceful fallback slide
        slide.background = { color: palette.dark || "1E2761" };
        slide.addText(slideData.title || "Slide", {
          x:0.5, y:2.0, w:9, h:1.5,
          fontSize:28, bold:true, color:"FFFFFF", fontFace:"Georgia", align:"center"
        });
      }
    }

    await pres.writeFile({ fileName: outputPath });
    const buf = fs.readFileSync(outputPath);
    res.set({
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": 'attachment; filename="deck.pptx"',
      "Content-Length": buf.length,
    });
    res.send(buf);
    console.log(`✓ Built ${slides.length} slides (${Math.round(buf.length/1024)}KB)`);
  } catch (err) {
    console.error("Build error:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    try { fs.rmSync(tmpDir, { recursive:true, force:true }); } catch(_) {}
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ DeckForge v5 executor at http://localhost:${PORT}`);
  console.log(`   15 layouts · pixel-perfect templates\n`);
});
