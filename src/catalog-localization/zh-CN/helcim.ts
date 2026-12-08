import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Helcim",
  description: "企业支付处理与客户账单管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_HELCIM_API_TOKEN",
      description:
        "用于 api-token 头的 Helcim API 令牌。可在所有工具 > 集成 > API 访问配置中创建：https://devdocs.helcim.com/docs/authentication-with-the-helcim-api-and-helcimpayjs",
    },
  },
};
