/**
 * Утилиты для подготовки изображений к отправке на сервер.
 *
 * Мок-сервер не умеет принимать файлы (нет multipart/upload), поэтому картинки
 * конвертируются в data URL (base64) и сохраняются строками в db.json.
 * Перед конвертацией изображение сжимается — иначе фото с телефона раздуют
 * db.json на десятки мегабайт и упрутся в лимит тела запроса.
 */

const DEFAULT_MAX_SIZE = 800
const DEFAULT_QUALITY = 0.8

/** Читает файл как data URL без сжатия */
function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'))
    reader.readAsDataURL(file)
  })
}

/**
 * Сжимает изображение до maxSize по большей стороне и возвращает data URL.
 * Если браузер не смог отрисовать файл (например, это SVG или битая картинка),
 * возвращает исходный файл как data URL без сжатия.
 */
export async function fileToCompressedDataUrl(
  file: File,
  maxSize: number = DEFAULT_MAX_SIZE,
  quality: number = DEFAULT_QUALITY,
): Promise<string> {
  const originalDataUrl = await readFileAsDataUrl(file)

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('Не удалось декодировать изображение'))
      img.src = originalDataUrl
    })

    const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
    const width = Math.round(image.width * scale)
    const height = Math.round(image.height * scale)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const context = canvas.getContext('2d')
    if (!context) return originalDataUrl

    context.drawImage(image, 0, 0, width, height)

    return canvas.toDataURL('image/jpeg', quality)
  } catch {
    return originalDataUrl
  }
}

/** Сжимает и конвертирует список файлов в data URL'ы */
export function filesToCompressedDataUrls(
  files: File[],
  maxSize: number = DEFAULT_MAX_SIZE,
  quality: number = DEFAULT_QUALITY,
): Promise<string[]> {
  return Promise.all(files.map((file) => fileToCompressedDataUrl(file, maxSize, quality)))
}
