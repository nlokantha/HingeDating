export const S3_CONSTANTS = {
  BUCKET: process.env.AWS_S3_BUCKET_NAME!,
  URL_EXPIRY: 60, // seconds
  MAX_FILE_SIZE_MB: 10,

  FOLDERS: {
    USERS: "users/",
    POSTS: "posts/",
    CHAT: "chat/",
  },
};