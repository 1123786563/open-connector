import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Digistore24",
  description: "数字产品销售、购买记录与买家管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DIGISTORE24_API_KEY",
      description:
        "Digistore24 API 密钥，随 X-DS-API-KEY 头发送。可在供应商视图的 设置 > 账户访问 > API 密钥 下创建：https://help.digistore24.com/hc/en-us/articles/23658595845009-Create-API-key。",
    },
  },
};
