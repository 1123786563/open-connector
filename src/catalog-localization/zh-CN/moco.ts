import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MOCO",
  description: "企业行政、客户档案与项目管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOCO_API_KEY",
      description:
        "MOCO API 密钥，使用 Token 认证。在个人资料的“集成”选项卡下查找用户 API 密钥，或在“设置 > 扩展 > API 和 Webhooks”中创建账户 API 密钥：https://everii-group.github.io/mocoapp-api-docs/authentication.html。",
    },
  },
};
