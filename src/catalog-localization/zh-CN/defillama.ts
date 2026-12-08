import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DeFiLlama",
  description: "DeFi 协议、数字资产与金融市场分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DeFiLlama API 密钥",
      description:
        "免费接口可选择无需认证。访问付费接口时，请在 https://defillama.com/subscription 订阅 API 套餐并获取密钥；连接时会查询剩余额度。",
    },
  },
};
