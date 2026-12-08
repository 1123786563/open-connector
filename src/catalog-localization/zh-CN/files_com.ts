import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Files.com",
  description: "托管云文件存储、传输与元数据管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FILES_COM_API_KEY",
      description:
        "Files.com API 密钥，随 X-FilesAPI-Key 请求头发送。请在 Files.com Web 界面中创建或查看 API 密钥：https://www.files.com/docs/sdk-and-apis/api-keys。",
    },
  },
};
