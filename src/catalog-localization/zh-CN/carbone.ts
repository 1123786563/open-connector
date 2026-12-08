import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Carbone",
  description: "基于模板的文档生成与报表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CARBONE_API_KEY",
      description:
        "Carbone API 密钥，用作 Authorization Bearer 令牌。从您的 Carbone 账户主页复制生产或测试密钥：https://account.carbone.io。",
    },
  },
};
