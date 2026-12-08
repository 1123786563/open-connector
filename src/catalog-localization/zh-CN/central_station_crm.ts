import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CentralStationCRM",
  description: "客户关系、企业资料与销售机会管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CENTRALSTATIONCRM_API_KEY",
      description:
        "CentralStationCRM API 密钥，通过 X-apikey 请求头发送。可在 CentralStationCRM 的“账户设置 > API”中创建或查看 API 密钥：https://centralstationcrm.com/api-basics。",
    },
  },
};
