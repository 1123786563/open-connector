import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Token Metrics",
  description: "加密货币市场数据、分析与交易信号",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TOKEN_METRICS_API_KEY",
      description:
        "Token Metrics API 密钥，随 x-api-key 请求头发送。在 https://app.tokenmetrics.com/en/api 创建或查看 API 密钥；认证文档见 https://developers.tokenmetrics.com/docs/authentication。",
    },
  },
};
