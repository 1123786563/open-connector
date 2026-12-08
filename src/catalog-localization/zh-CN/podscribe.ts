import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Podscribe",
  description: "播客与音频广告效果衡量、归因与研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PODSCRIBE_API_KEY",
      description:
        "Podscribe API 密钥，作为 Bearer 令牌发送。Podscribe 为公共 API 访问提供密钥；参阅 https://docs.api.podscribe.com/。",
    },
  },
};
