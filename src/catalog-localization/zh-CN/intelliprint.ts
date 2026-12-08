import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Intelliprint",
  description: "打印邮寄任务与收件人列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "INTELLIPRINT_API_KEY",
      description:
        "随 Authorization 请求头发送的 Intelliprint API 密钥。可在 Intelliprint 账户的 API 密钥页面创建或管理 API 密钥：https://account.intelliprint.net/api_keys。",
    },
  },
};
