import imagemin from "imagemin";
import imageminMozjpeg from "imagemin-mozjpeg";
import imageminPngquant from "imagemin-pngquant";
import imageminWebp from "imagemin-webp";
import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputFolder = "./src/app/public";
const outputFolder = "./src/app/public-compressed";

if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

async function compressImages() {
  console.log("⏳ Mengompres gambar dari src/app/public ...");

  await imagemin([`${inputFolder}/**/*.{jpg,jpeg,png}`], {
    destination: outputFolder,
    plugins: [
      imageminMozjpeg({ quality: 60 }),
      imageminPngquant({ quality: [0.4, 0.6] }),
    ],
  });

  const files = fs.readdirSync(inputFolder);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const filePath = path.join(inputFolder, file);

    if ([".jpg", ".jpeg", ".png"].includes(ext)) {
      const outputWebp = path.join(outputFolder, file.replace(ext, ".webp"));
      await sharp(filePath).webp({ quality: 70 }).toFile(outputWebp);
    }
  }

  console.log("✅ Kompresi selesai! Hasil: src/app/public-compressed/");
}

compressImages();
