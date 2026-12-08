import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cin7 Core",
  description: "库存、商品、供应商与客户运营管理",
  auth: {
    api_key: {
      label: "API 应用程序密钥",
      placeholder: "CIN7_CORE_API_APPLICATION_KEY",
      description:
        "Cin7 Core API 应用程序密钥，随 api-auth-applicationkey 标头发送。登录后可在 Cin7 Core ExternalAPI 设置页面与账户 ID 一起创建或查看：https://inventory.dearsystems.com/ExternalAPI。",
    },
  },
};
