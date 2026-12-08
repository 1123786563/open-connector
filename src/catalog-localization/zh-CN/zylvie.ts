import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zylvie",
  description: "数字产品交易、许可证、优惠券与订阅管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZYLVIE_API_KEY",
      description:
        "Zylvie API 密钥，作为 Bearer 令牌发送。从 Settings > API 复制：https://developers.zylvie.com/settings/api",
    },
  },
};
