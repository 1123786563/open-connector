import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cyberimpact",
  description: "邮件营销受众、联系人分组与内容模板",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "eyJ...",
      description:
        "Cyberimpact API 令牌，作为 Bearer 令牌发送。可在 Cyberimpact 应用的开发者 > API 令牌 下创建和管理：https://app.cyberimpact.com/。",
    },
  },
};
