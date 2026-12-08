import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "urlscan.io",
  description: "网站安全扫描与可搜索网页分析结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "URLSCAN_API_KEY",
      description:
        "随 API-Key 头发送的 urlscan.io API 密钥。创建账户并从用户区域管理 API 密钥：https://urlscan.io/user/。",
    },
  },
};
