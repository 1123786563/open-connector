import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "noCRM.io",
  description: "销售线索跟踪、跟进记录与提醒",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "nocrm_api_key",
      description: "noCRM.io API 密钥，通过 X-API-KEY 请求头发送。",
    },
  },
};
