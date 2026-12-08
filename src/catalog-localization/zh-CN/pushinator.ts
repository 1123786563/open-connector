import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pushinator",
  description: "按频道向订阅设备发送推送通知",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Pushinator API 密钥",
      description:
        "在 https://console.pushinator.com/tokens 创建 API 密钥，以 Bearer 令牌发送。连接时仅检查密钥非空，运行 action 时由 Pushinator 验证。",
    },
  },
};
