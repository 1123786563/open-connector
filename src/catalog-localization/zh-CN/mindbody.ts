import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mindbody",
  description: "健身与健康商家、课程及服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MINDBODY_API_KEY",
      description:
        "Mindbody Consumer API 密钥，通过 API-Key 头发送。在 Mindbody 开发者门户的“账户 > API 凭据”下创建和查看 API 密钥：https://developers.mindbodyonline.com。",
    },
  },
};
