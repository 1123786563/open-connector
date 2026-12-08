import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cisco Meraki",
  description: "云端网络管理与联网设备资产清单",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MERAKI_DASHBOARD_API_KEY",
      description:
        "Cisco Meraki Dashboard API 密钥。可在 Meraki 控制台的“组织 > API 和 Webhooks > API 密钥和访问”中生成或管理个人 API 密钥：https://developer.cisco.com/meraki/api-v1/authorization/",
    },
  },
};
