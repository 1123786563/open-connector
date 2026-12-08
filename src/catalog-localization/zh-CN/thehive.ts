import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TheHive",
  description: "安全事件响应、告警与调查案件管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 TheHive API 密钥",
      description:
        "作为 Bearer 令牌发送的 API 密钥。在 TheHive 4 中，组织管理员可以从“组织”>“创建 API 密钥”创建。请参阅 https://docs.thehive-project.org/thehive/legacy/thehive4/。",
    },
  },
};
