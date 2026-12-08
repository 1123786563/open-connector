import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Publora",
  description: "创建、定时发布社交帖子并跟踪各账号的发布结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_...",
      description:
        "在 https://publora.com 控制台的 API 页面创建密钥。操作说明：https://docs.publora.com/authentication。请求通过 x-publora-key 发送密钥。",
    },
  },
};
