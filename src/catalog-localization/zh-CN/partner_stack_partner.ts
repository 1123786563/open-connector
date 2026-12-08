import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PartnerStack Partner",
  description: "合作伙伴计划发现与推广奖励跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARTNERSTACK_PARTNER_API_KEY",
      description:
        "PartnerStack Partner API 密钥，随 Authorization Bearer 请求头发送。请在 Partner 仪表板的“设置”->“API”下查找：https://docs.partnerstack.com/reference/partner-api-authentication。",
    },
  },
};
