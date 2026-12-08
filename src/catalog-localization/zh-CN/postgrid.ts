import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PostGrid",
  description: "使用可复用模板自动印刷并邮寄文档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POSTGRID_API_KEY",
      description:
        "随 x-api-key 请求头发送的 PostGrid Print & Mail API 密钥。可在 PostGrid 仪表板创建或复制：https://dashboard.postgrid.com/",
    },
  },
};
