import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kraken.io",
  description: "图像压缩、优化与分发文件处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "kraken_api_key",
      description:
        "Kraken.io API 密钥，用于 auth.api_key 请求体。在您的 Kraken.io 账户 API 凭据页面找到：https://kraken.io/account/api-credentials",
    },
  },
};
