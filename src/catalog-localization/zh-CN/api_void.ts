import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "APIVoid",
  description: "网址、域名、IP 与邮箱的信誉和黑名单检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APIVOID_API_KEY",
      description:
        "APIVoid API 密钥，通过 X-API-Key 请求头发送。可在 APIVoid 控制台中创建或查看 API 密钥：https://dash.apivoid.com/",
    },
  },
};
