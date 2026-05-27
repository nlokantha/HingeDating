export interface PresignedUrlRequest {
  fileName: string;
  fileType: string;
  folder: string;
}

export interface UploadedFileResponse {
  url: string;
  key: string;
}