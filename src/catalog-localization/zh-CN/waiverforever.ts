import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WaiverForever",
  description: "电子免责协议模板、签署申请与记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WAIVERFOREVER_API_KEY",
      description:
        "WaiverForever API 密钥，通过 X-API-Key 请求头发送。可在 WaiverForever 账户的“设置 / 集成”中生成：https://app.waiverforever.com/settings/integrations",
    },
  },
};
