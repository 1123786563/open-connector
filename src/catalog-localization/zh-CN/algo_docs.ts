import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AlgoDocs",
  description: "使用可配置模板提取文档中的数据",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "ALGODOCS_API_KEY",
      description:
        "AlgoDocs Secret API 密钥，随 x-api-key 请求头发送。可在 AlgoDocs REST API 设置页面创建或查看：https://app.algodocs.com/restapi。",
    },
  },
};
