import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Codacy",
  description: "自动代码质量分析与仓库评审指标",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CODACY_API_TOKEN",
      description:
        "通过 api-token 请求头发送的 Codacy 账户 API 令牌。请在 Codacy 用户设置的 API 令牌下生成一个：https://docs.codacy.com/codacy-api/api-tokens/#account-api-tokens。",
    },
  },
};
