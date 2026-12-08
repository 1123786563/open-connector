import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Klipfolio",
  description: "业务看板、数据源与绩效可视化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KLIPFOLIO_API_KEY",
      description:
        "Klipfolio API 密钥，随 kf-api-key 请求头发送。从您的 Klipfolio“我的个人资料”页面生成或复制 API 密钥：https://support.klipfolio.com/hc/en-us/articles/215546648-Managing-API-keys。",
    },
  },
};
