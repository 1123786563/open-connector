import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Listen Notes",
  description: "播客搜索、单集发现与目录数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LISTENNOTES_API_KEY",
      description:
        "Listen Notes API 密钥，通过 X-ListenAPI-Key 请求头使用。可在 Listen API 仪表盘中创建：https://www.listennotes.com/api/dashboard/",
    },
  },
};
