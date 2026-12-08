import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quant Data",
  description: "期权市场交易、敞口分析与金融新闻",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "qd_...",
      description:
        "作为 Bearer 凭据发送的 Quant Data API 密钥。在 Quant Data 仪表板创建和管理密钥：https://v3.quantdata.us。",
    },
  },
};
