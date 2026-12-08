import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BoldSign",
  description: "文档电子签名与签署进度跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BOLDSIGN_API_KEY",
      description:
        "BoldSign API 密钥，随 X-API-KEY 请求头发送。请在 BoldSign 的 API > API Key 页面生成并复制密钥：https://developers.boldsign.com/authentication/api-key/",
    },
  },
};
