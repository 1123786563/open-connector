import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Postiz",
  description: "跨渠道社交媒体内容排期与发布",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POSTIZ_API_KEY",
      description:
        "Postiz API 密钥，通过 Authorization 请求头发送。可在 https://platform.postiz.com/ 的 Settings → Developers → Public API 中获取。",
    },
  },
};
