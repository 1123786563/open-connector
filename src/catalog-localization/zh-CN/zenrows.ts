import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ZenRows",
  description: "公开网页抓取与结构化内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZENROWS_API_KEY",
      description:
        "ZenRows API 密钥，用作抓取请求的 apikey 查询参数和用量查询的 X-API-Key 请求头。可在 ZenRows Builder 控制台中查找或创建：https://app.zenrows.com/builder。",
    },
  },
};
