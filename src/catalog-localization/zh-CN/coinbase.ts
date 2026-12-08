import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coinbase",
  description: "加密货币交易账户与数字资产交易",
  auth: {
    api_key: {
      label: "API 私钥",
      placeholder: "-----BEGIN EC PRIVATE KEY-----",
      description:
        "PEM 格式的 Coinbase CDP API 私钥。请在 https://portal.cdp.coinbase.com/projects/api-keys 创建 Secret API Key，选择 ECDSA 作为签名算法，并准确复制创建弹窗中显示的私钥。",
    },
  },
};
