import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Alpha Vantage",
  description: "金融市场行情、公司报表与新闻数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Alpha Vantage API 密钥",
      description:
        "Alpha Vantage API 密钥，随 apikey 查询参数发送。请在 https://www.alphavantage.co/support/#api-key 申请免费密钥。",
    },
  },
};
