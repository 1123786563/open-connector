import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Moorcheh",
  description: "语义文档搜索与知识检索存储",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOORCHEH_API_KEY",
      description:
        "Moorcheh API 密钥，随 x-api-key 请求头发送。按照 https://docs.moorcheh.ai/guides/authentication 中的说明从 https://console.moorcheh.ai 的“API 密钥”部分创建或复制密钥。",
    },
  },
};
