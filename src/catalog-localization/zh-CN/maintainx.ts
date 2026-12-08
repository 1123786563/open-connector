import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MaintainX",
  description: "维护工单与一线运营协同",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAINTAINX_API_KEY",
      description:
        "MaintainX REST API 密钥，通过 Authorization: Bearer 头发送。在 MaintainX 的“设置 > 集成 > API 密钥”下生成密钥：https://app.getmaintainx.com/settings/integrations/apiKeys。",
    },
  },
};
