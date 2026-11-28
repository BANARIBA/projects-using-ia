import { FileValidator } from "@nestjs/common";

export class AudioFileValidator extends FileValidator<{}> {
  isValid(file?: Express.Multer.File): boolean {
    if (!file) return false;

    const allowedMimeTypes = [
      'audio/mp4',  // M4A
      'audio/x-m4a', // M4A alternativo
      'audio/mpeg', // MP3
      'audio/wav',  // WAV
      'audio/ogg',  // OGG
      'audio/webm', // WEBM
    ];

    return allowedMimeTypes.includes(file.mimetype);
  }

  buildErrorMessage(): string {
    return 'Only accepts audio files (M4A, MP3, WAV, OGG, WEBM)';
  }
}