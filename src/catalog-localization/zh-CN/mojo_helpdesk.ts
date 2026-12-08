import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mojo Helpdesk",
  description: "支持工单管理与客户服务协作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mojo_helpdesk_api_key",
      description:
        "Mojo Helpdesk agent API 密钥，通过 X-API-KEY 请求头发送。在 My profile > Dev settings > API keys 中生成或复制：https://help.mojohelpdesk.com/help/article/115455。",
    },
  },
};
