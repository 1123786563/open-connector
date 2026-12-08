import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NeetoDesk",
  description: "客户支持工单、回复与团队协同",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "neetodesk_api_key",
      description:
        "NeetoDesk 工作区 API 密钥，通过 X-Api-Key 头发送。在设置 > API 密钥中创建：https://help.neetodesk.com/articles/api-keys。",
    },
  },
};
