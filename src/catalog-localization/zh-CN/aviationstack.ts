import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Aviationstack",
  description: "航班追踪、航线与机场基础数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AVIATIONSTACK_API_KEY",
      description:
        "Aviationstack API 密钥，通过 access_key 查询参数发送。在 APILayer 仪表盘中找到：https://apilayer.com/docs/article/managing-api-keys",
    },
  },
};
