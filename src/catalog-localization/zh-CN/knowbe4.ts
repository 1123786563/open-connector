import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KnowBe4",
  description: "安全意识培训与员工风险报告",
  auth: {
    api_key: {
      label: "报告 API 密钥",
      placeholder: "KNOWBE4_REPORTING_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 KnowBe4 Reporting API 密钥。可在 Reporting API 管理控制台生成：https://training.knowbe4.com/app/api_tokens/reporting。",
    },
  },
};
