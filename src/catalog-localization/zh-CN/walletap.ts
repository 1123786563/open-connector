import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Walletap",
  description: "数字钱包凭证模板与已发行凭证管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "wt_live_...",
      description:
        "Walletap API 密钥，通过 X-API-Key 请求头发送。请在设置 > API keys 中创建或复制：https://app.walletap.com/settings。",
    },
  },
};
