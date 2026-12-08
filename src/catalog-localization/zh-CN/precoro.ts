import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Precoro",
  description: "采购订单、供应商与库存管理",
  auth: {
    api_key: {
      label: "X-AUTH-TOKEN",
      placeholder: "PRECORO_X_AUTH_TOKEN",
      description:
        "Precoro 公司 API 令牌，随 X-AUTH-TOKEN 请求头发送。在 Precoro 的“配置”->“集成”->“API 密钥”下生成：https://help.precoro.com/using-api-in-precoro。",
    },
  },
};
