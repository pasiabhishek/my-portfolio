import { existsSync, mkdirSync, readFileSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const gallerySource = readFileSync(join(root, "src/lib/gallery-data.js"), "utf8");
const moduleContainer = { exports: {} };
runInNewContext(
  `${gallerySource.replace(/^export const /gm, "const ")}\nmodule.exports = { galleryPhotos };`,
  { module: moduleContainer },
);
const gallery = moduleContainer.exports.galleryPhotos;
const metadata = new Map(gallery.map((photo) => [
  resolve(root, `public${photo.src}`),
  { title: photo.alt, description: photo.caption },
]));
metadata.set(resolve(root, "public/images/profile/pasi-abhishek-master-aazam.jpg"), {
  title: "Pasi Abhishek portrait, known as Master Aazam",
  description: "Portrait of Pasi Abhishek, known as Master Aazam.",
});
metadata.set(resolve(root, "public/books/lekh-by-aazam-book-cover.jpg"), {
  title: "Lekh by Aazam book cover",
  description: "The cover of Lekh by Aazam shows its title above a feather illustration.",
});
metadata.set(resolve(root, "public/books/raagwaanjyoti-the-light-of-melodies-book-cover.jpg"), {
  title: "Raagwaanjyoti: The Light of Melodies book cover",
  description: "The cover of Raagwaanjyoti shows its title and English subtitle above a flying bird illustration.",
});

const backupDir = join(root, ".image-originals");
mkdirSync(backupDir, { recursive: true });
for (const [file, fields] of metadata) {
  if (!existsSync(file)) throw new Error(`Missing image: ${file}`);
  const backup = join(backupDir, file.slice(root.length + 1).replace(/[\\/]/g, "__"));
  if (!existsSync(backup)) copyFileSync(file, backup);
  const args = [
    `-IPTC:ObjectName=${fields.title}`,
    `-XMP-dc:Title=${fields.title}`,
    `-IPTC:Caption-Abstract=${fields.description}`,
    `-XMP-dc:Description=${fields.description}`,
    "-IPTC:By-line=Pasi Abhishek",
    "-XMP-dc:Creator=Pasi Abhishek",
    "-IPTC:Credit=Pasi Abhishek",
    "-IPTC:CopyrightNotice=© 2026 Pasi Abhishek",
    "-XMP-dc:Rights=© 2026 Pasi Abhishek",
    "-XMP-xmpRights:WebStatement=https://pasiabhishek.vercel.app/license-and-usage",
    "-overwrite_original",
    file,
  ];
  const result = spawnSync("exiftool", args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`exiftool failed for ${file}`);
}
console.log(`Embedded metadata in ${metadata.size} images.`);
