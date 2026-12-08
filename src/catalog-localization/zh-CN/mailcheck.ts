import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailcheck",
  description: "带风险指标的邮箱与域名验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "USERCHECK_API_KEY",
      description:
        "UserCheck API 密钥，用于 Authorization Bearer 标头。请在仪表盘的 API 密钥部分生成：https://www.usercheck.com/docs/api/authentication",
    },
  },
};
