import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Perdoo",
  description: "OKR 目标、绩效指标与进展跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "perdoo_api_token",
      description:
        "Perdoo API 令牌，作为 Bearer 令牌发送。在个人设置 > API 令牌中创建：https://web.perdoo.com/settings/user/api-tokens。",
    },
  },
};
