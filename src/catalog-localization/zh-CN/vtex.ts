import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VTEX",
  description: "数字商务、商品目录与店铺运营",
  auth: {
    api_key: {
      label: "应用密钥",
      placeholder: "VTEX_APP_KEY",
      description:
        "VTEX API 应用密钥，放在 X-VTEX-API-AppKey 请求头中发送。在账户设置中创建和管理 API 密钥，详见 VTEX API 密钥指南：https://developers.vtex.com/docs/guides/api-authentication-using-api-keys。",
    },
  },
};
