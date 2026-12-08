import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "lemlist",
  description: "销售外联活动与潜客互动跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LEMLIST_API_KEY",
      description:
        "lemlist API 密钥，用作 HTTP Basic Auth 密码，用户名为空。在 lemlist 的 Settings > Integrations 中生成：https://app.lemlist.com/settings/integrations",
    },
  },
};
