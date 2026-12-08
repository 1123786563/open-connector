import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LiveAgent",
  description: "客户支持工单与联系人沟通管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LIVEAGENT_API_KEY",
      description:
        "LiveAgent API 密钥，随 apikey 请求头发送。从 LiveAgent 管理面板生成或复制 API 密钥：https://support.liveagent.com/741982-API-key。",
    },
  },
};
