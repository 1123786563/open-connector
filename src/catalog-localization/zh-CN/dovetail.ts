import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dovetail",
  description: "结构化研究笔记与定性分析资料库",
  auth: {
    api_key: {
      label: "个人 API 密钥",
      placeholder: "粘贴您的 Dovetail 个人 API 密钥",
      description:
        "Dovetail 个人 API 密钥，在 Authorization Bearer 头中发送。可在 设置 -> 账户 -> 个人 API 密钥 中生成：https://dovetail.com/settings/user/account。",
    },
  },
};
