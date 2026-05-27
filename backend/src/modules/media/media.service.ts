import { S3Service } from "../../services/s3/s3.service";




const s3 = new S3Service();

export class MediaService {
  async getUploadUrl(file: any) {
    return s3.generateUploadUrl({
      fileName: file.name,
      fileType: file.type,
      folder: "users/",
    });
  }
}