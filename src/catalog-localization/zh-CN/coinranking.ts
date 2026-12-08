import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coinranking",
  description: "加密货币排名、历史价格与市场统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "coinranking_api_key",
      description:
        "Coinranking API 密钥，通过 x-access-token 请求头发送。注册后，可从仪表板概览中复制：https://coinranking.com/api/documentation",
    },
  },
};
