import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ShipBob",
  description: "电商履约、库存与仓储网络管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "SHIPBOB_PERSONAL_ACCESS_TOKEN",
      description:
        "ShipBob 个人访问令牌，随 Authorization: Bearer 请求头发送。可在 ShipBob 控制台的集成 > API 令牌下生成：https://web.shipbob.com/app/merchant/#/Integrations/token-management。",
    },
  },
};
