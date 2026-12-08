import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Benchmark Email",
  description: "邮件营销活动与订阅者名单管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BENCHMARK_EMAIL_API_TOKEN",
      description:
        "用于 XMLAPI 查询参数（token/method/output=json）的 Benchmark Email API 令牌。请在 Benchmark Email 开发者设置和 API 指南中创建或查看：https://www.benchmarkemail.com/features/api/。",
    },
  },
};
