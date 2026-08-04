export const ACCEPTED_FILE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;

export const ACCEPTED_FILE_LABEL =
  "Supports PNG • JPG • JPEG • WEBP";

export const MAX_FILE_SIZE_MB = 20;

export const MAX_FILE_SIZE_BYTES =
  MAX_FILE_SIZE_MB * 1024 * 1024;