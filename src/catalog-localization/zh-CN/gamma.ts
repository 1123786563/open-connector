import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gamma",
  description: "AI 演示文稿、文档与网页制作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-gamma-...",
      description:
        "Gamma API 密钥，通过 X-API-KEY 请求头发送。请在设置 > API 密钥中生成或管理：https://gamma.app/settings/api-keys",
    },
  },
};
