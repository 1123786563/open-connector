import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StoreCensus",
  description: "电商店铺发现与网站技术情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "your.api.key",
      description:
        "StoreCensus API 密钥随 Authorization Bearer 标头发送。登录后从 StoreCensus 账户的 API 页面生成：https://www.storecensus.com/api。",
    },
  },
};
