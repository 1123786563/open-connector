import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Magnific (Freepik)",
  description: "图库素材、创意资源与设计文件下载",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAGNIFIC_API_KEY",
      description:
        "随 x-magnific-api-key 头发送的 Freepik/Magnific API 密钥。请以管理员身份登录，并在 API 密钥仪表板中创建密钥：https://www.magnific.com/user/api-keys。",
    },
  },
};
