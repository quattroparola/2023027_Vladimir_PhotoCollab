const MAX_IMAGE_SIZE = 1024 * 1024

export function readImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve('')
      return
    }

    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file.'))
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      reject(new Error('Image must be 1 MB or smaller.'))
      return
    }

    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Could not read image file.'))
    reader.readAsDataURL(file)
  })
}

export async function readMultipleImageFiles(fileList, maxFiles = 4) {
  const files = Array.from(fileList || [])
  if (files.length > maxFiles) {
    throw new Error(`Choose up to ${maxFiles} gallery images.`)
  }
  return Promise.all(files.map((file) => readImageFile(file)))
}
