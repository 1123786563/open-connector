import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Omise",
  description: "在线支付处理与客户付款记录",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "skey_test_... 或 skey_live_...",
      description:
        "用于服务端 API 请求的 Omise 密钥。测试密钥可从 https://dashboard.omise.co/test/keys 复制，生产密钥可从 https://dashboard.omise.co/live/api-keys 复制。",
    },
  },
};
