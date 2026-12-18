
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const inputDir = "public/portofolio";
const outputDir = "public/optimized";

await mkdir(outputDir, { recursive: true });

const files = await readdir(inputDir);

for (const file of files) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;

    const input = path.join(inputDir, file);
    const output = path.join(
        outputDir,
        `${path.parse(file).name}.webp`
    );

    await sharp(input)
        .webp({ quality: 80 })
        .toFile(output);

    console.log(`Converted: ${file}`);
}
