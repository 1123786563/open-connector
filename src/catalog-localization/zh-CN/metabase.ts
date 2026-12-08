import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Metabase",
  description: "通过查询、图表与看板进行商业智能分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mb_api_key_...",
      description:
        "Metabase API 密钥，通过 X-API-Key 请求头发送。可在 Metabase 的管理设置 > 身份验证 > API 密钥中创建：https://www.metabase.com/docs/latest/people-and-groups/api-keys",
    },
  },
};
