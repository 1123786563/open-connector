import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Alpaca",
  description: "证券交易、投资组合记录与金融市场数据",
  auth: {
    api_key: {
      label: "API Secret Key",
      placeholder: "APCA_API_SECRET_KEY",
      description:
        "Alpaca API Secret Key，随 APCA-API-SECRET-KEY 请求头发送。请从 Alpaca 控制台的 API 密钥页面生成模拟或实盘 API 密钥：https://app.alpaca.markets/paper/dashboard/overview",
    },
  },
};
