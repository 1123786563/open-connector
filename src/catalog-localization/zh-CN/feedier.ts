import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Feedier",
  description: "客户反馈分析与可分享的体验报告",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "FEEDIER_PRIVATE_API_KEY",
      description:
        "Feedier 私有 API 密钥，作为 Bearer token 发送。请在组织设置 > API 中创建或查看：https://dashboard.feedier.com。",
    },
  },
};
