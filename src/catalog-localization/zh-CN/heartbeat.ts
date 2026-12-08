import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Heartbeat",
  description: "在线社区、成员访问与活动组织",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "heartbeat_api_key",
      description:
        "作为 Bearer 令牌发送的 Heartbeat API 密钥。可在您的 Heartbeat 社区中通过“设置 > 系统 > API 密钥”创建：https://help.heartbeat.chat/hc/en-us/articles/33257714954001-Heartbeat-API。",
    },
  },
};
