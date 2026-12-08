import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "airfocus",
  description: "产品优先级决策、路线图与客户反馈管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "AIRFOCUS_PERSONAL_ACCESS_TOKEN",
      description:
        "airfocus 个人访问令牌，作为 Bearer 令牌发送。需包含 profile:read 以进行连接验证，以及 workspace:read 或 workspace 以执行所选操作。可在账户设置 > API 密钥下创建：https://help.lucid.co/hc/en-us/articles/43062348823572-Use-an-API-with-airfocus",
    },
  },
};
