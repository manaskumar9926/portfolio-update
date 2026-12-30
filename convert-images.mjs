import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const directory = path.join(process.cwd(), 'public/images')
const MAX_WEBP_DIMENSION = 16383

async function fileExists(filePath) {
  try {
    await fs.access(filePath)
    return true
  } catch {
    return false
  }
}

async function convertImages(dir) {
  const files = await fs.readdir(dir, { withFileTypes: true })

  for (const file of files) {
    const fullPath = path.join(dir, file.name)

    if (file.isDirectory()) {
      await convertImages(fullPath)
      continue
    }

    if (!/\.(png)$/i.test(file.name)) continue

    const output = fullPath.replace(/\.png$/i, '.webp')
    const baseName = file.name.toLowerCase()

    // Preserve active curated portrait used in About/Hero
    if (baseName === 'photo.png' && (await fileExists(output))) {
      console.log(`Skipped (preserved existing active file): ${path.basename(output)}`)
      continue
    }

    try {
      const meta = await sharp(fullPath).metadata()
      let pipeline = sharp(fullPath)

      if (
        (meta.width && meta.width > MAX_WEBP_DIMENSION) ||
        (meta.height && meta.height > MAX_WEBP_DIMENSION)
      ) {
        pipeline = pipeline.resize({
          width: MAX_WEBP_DIMENSION,
          height: MAX_WEBP_DIMENSION,
          fit: 'inside',
          withoutEnlargement: true,
        })
      }

      await pipeline.webp({ quality: 82, effort: 5 }).toFile(output)
      const [inStat, outStat, outMeta] = await Promise.all([
        fs.stat(fullPath),
        fs.stat(output),
        sharp(output).metadata(),
      ])
      console.log(
        `Converted: ${file.name} -> ${path.basename(output)} (${Math.round(inStat.size / 1024)}KB -> ${Math.round(outStat.size / 1024)}KB, ${outMeta.width}x${outMeta.height})`
      )
    } catch (error) {
      console.error(`Failed: ${file.name} —`, error instanceof Error ? error.message : error)
    }
  }
}

convertImages(directory).catch(console.error)
