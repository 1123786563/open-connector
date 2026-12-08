import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PingBell",
  description: "业务事件通知与交易提醒信号",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PINGBELL_API_KEY",
      description:
        "PingBell API 密钥，在 x-api-key 请求头中发送。从 PingBell 设置中复制：https://pingbell.io/knowledge-base/account-billing/getting-your-api-key/",
    },
  },
};
