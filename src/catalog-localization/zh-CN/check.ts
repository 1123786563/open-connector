import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Check",
  description: "工资服务基础设施、地址验证与税务参考数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHECK_API_KEY",
      description:
        "Check API 密钥，作为 Authorization Bearer 令牌发送。请使用 Check 账户中的沙箱或生产密钥，详见官方环境文档：https://docs.checkhq.com/docs/understanding-sandbox-and-production-environments",
    },
  },
};
