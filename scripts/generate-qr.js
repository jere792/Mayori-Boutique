const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");

const target = "https://mayuri-boutique.pages.dev/";
const outDir = path.join(__dirname, "..", "public");
const outFile = path.join(outDir, "qr-mayuri.png");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

QRCode.toFile(outFile, target, {
  width: 512,
  margin: 2,
  errorCorrectionLevel: "M",
  color: {
    dark: "#000000",
    light: "#ffffff",
  },
})
  .then(() => console.log("QR generado:", outFile))
  .catch((err) => {
    console.error("Error generando QR:", err);
    process.exit(1);
  });