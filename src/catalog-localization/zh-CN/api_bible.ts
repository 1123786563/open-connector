import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "API.Bible",
  description: "圣经多译本、章节查询与经文搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "API_BIBLE_API_KEY",
      description:
        "API.Bible API 密钥，通过 api-key 请求头发送。审批通过后，从凭据页面复制：https://scripture.api.bible/admin/applications",
    },
  },
};
