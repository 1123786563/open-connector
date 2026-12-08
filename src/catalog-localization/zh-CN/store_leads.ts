import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Store Leads",
  description: "电商店铺域名、应用与技术使用情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "a174****-****-****-****-****c6ee",
      description:
        "Store Leads API 密钥随 Authorization Bearer 标头发送。从 Store Leads 账户页面的“API”选项卡生成：https://storeleads.app/account。",
    },
  },
};
