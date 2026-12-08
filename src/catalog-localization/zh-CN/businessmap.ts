import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Businessmap",
  description: "通过看板、工作流与任务卡片管理工作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "businessmap_api_key",
      description:
        "通过 apikey 请求头发送的 Businessmap API 密钥。请在 Businessmap 的“我的账户”>“API”中查找或生成：https://knowledgebase.businessmap.io/hc/en-us/articles/360012393692-Businessmap-REST-API。",
    },
  },
};
