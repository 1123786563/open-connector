import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Orbit",
  description: "人物搜索、资料补全与职业变动监测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_orb_...",
      description:
        "在 https://developer.orbitsearch.com/dashboard/keys 创建密钥。连接验证通过群体报价进行，不启动搜索，要求 search:read。读取资料需 profile:read，监测需 watchers:write，Webhook 管理需 webhooks:write。密钥通过 Bearer 发送。",
    },
  },
};
