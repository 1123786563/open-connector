import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FTShare",
  description: "公司财务报表、业绩快报与预告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description: "登录 FTShare 后在 https://ftai.chat/me/profile 获取 API 密钥。可用数据集与请求额度取决于订阅套餐。",
    },
  },
};
