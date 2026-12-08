import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Superchat",
  description: "企业共享消息渠道与客户联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SUPERCHAT_API_KEY",
      description:
        "Superchat 工作区 API 密钥，通过 X-API-KEY 请求头发送。在 Superchat Web 应用中，前往“设置”>“API”查找，或直接打开集成设置：https://app.superchat.de/settings/integrations",
    },
  },
};
