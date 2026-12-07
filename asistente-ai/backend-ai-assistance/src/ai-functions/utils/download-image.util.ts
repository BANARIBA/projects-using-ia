import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { BadRequestException } from '@nestjs/common';

export const downloadImage = async (
  input: string,
): Promise<{ filename: string; localPath: string }> => {
  let buffer: Buffer;

  const normalizedInput = /^localhost:\d+\//i.test(input)
    ? `http://${input}`
    : input;

  if (/^https?:\/\//i.test(normalizedInput)) {
    const response = await fetch(normalizedInput);

    if (!response.ok) {
      throw new BadRequestException(
        `No se pudo descargar la imagen: ${response.status}`,
      );
    }

    buffer = Buffer.from(await response.arrayBuffer());
  } else {
    const base64 = normalizedInput
      .replace(/^data:image\/[^;]+;base64,/i, '')
      .replace(/\s/g, '');

    buffer = Buffer.from(base64, 'base64');
  }

  const metadata = await sharp(buffer).metadata();

  if (!buffer.length || !metadata.format) {
    throw new BadRequestException('El contenido recibido no es una imagen válida');
  }
  const filename = `${randomUUID()}.png`;
  const folderPath = path.resolve(__dirname, '../../../generation/images');
  const localPath = path.join(folderPath, filename);

  await mkdir(folderPath, { recursive: true });
  await sharp(buffer).png().ensureAlpha().toFile(localPath);

  return { filename, localPath };
};

export const downloadBase64ImageAsPng = async (base64Image: string): Promise<string> => {
  // Funciona tanto con una data URL como con base64 sin encabezado.
  const base64Payload = base64Image.split(';base64,').pop();

  if (!base64Payload) {
    throw new Error('La imagen base64 está vacía o no es válida');
  }

  const imageBuffer = Buffer.from(base64Payload, 'base64');

  const folderPath = path.resolve(__dirname, '../../../generation/images');
  fs.mkdirSync(folderPath, { recursive: true });

  const imageNamePng = `${Date.now()}-64.png`;
  const imagePath = path.join(folderPath, imageNamePng);

  await sharp(imageBuffer)
    .png()
    .ensureAlpha()
    .toFile(imagePath);

  return imagePath;
};

export const getImagePath = (fileId: string): string => {
  const folderPath = path.resolve(__dirname, '../../../generation/images');
  const localPath = path.join(folderPath, fileId);
  return localPath;
}