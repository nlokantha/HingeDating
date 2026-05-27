import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { PresignedUrlRequest } from "./s3.types";
import { S3_CONSTANTS } from "./s3.constants";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client } from "./s3.client";



export class S3Service {

      /**
   * Generate upload URL (BEST PRACTICE)
   * Client uploads directly to S3
   */

      async generateUploadUrl(data:PresignedUrlRequest){
        const key = `${data.folder}${Date.now()}-${data.fileName}`;

        const command = new PutObjectCommand({
          Bucket: S3_CONSTANTS.BUCKET,
          Key: key,
          ContentType: data.fileType,
        });

        const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: S3_CONSTANTS.URL_EXPIRY });

        return {
            url: uploadUrl,
            key,
            publicUrl: this.getPublicUrl(key)
        }
      }

      // get public file URL
      getPublicUrl(key:string){
        return `https://${S3_CONSTANTS.BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
      }

      //delete file from s3
      async deleteFile(key:string){
        const command = new DeleteObjectCommand({
          Bucket: S3_CONSTANTS.BUCKET,
          Key: key,
        });

        await s3Client.send(command);
      }


      // get file (BEST PRACTICE)
      async getFile(key:string){
        const command = new GetObjectCommand({
          Bucket: S3_CONSTANTS.BUCKET,
          Key: key,
        });

        return await s3Client.send(command);
      }


      async getDownloadUrl(key:string){
        const command = new GetObjectCommand({
          Bucket: S3_CONSTANTS.BUCKET,
          Key: key,
        });

        const downloadUrl = await getSignedUrl(s3Client, command, { expiresIn: S3_CONSTANTS.URL_EXPIRY });

        return downloadUrl;
      }


}