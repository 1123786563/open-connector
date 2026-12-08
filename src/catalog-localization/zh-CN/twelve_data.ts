import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Twelve Data",
  description: "金融工具价格与历史市场时间序列",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "twelvedata_api_key",
      description:
        "Twelve Data API 密钥，用于 Authorization: apikey 请求头。注册并在 Twelve Data 控制台中找到，详见 https://twelvedata.com/docs。",
    },
  },
};
