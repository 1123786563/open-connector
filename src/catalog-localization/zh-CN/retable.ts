import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Retable",
  description: "用于结构化业务数据的协作式在线表格",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RTBL-v1-...",
      description:
        "Retable API 密钥，通过 ApiKey 请求头发送。请在 Retable 个人资料的 API 页面创建、启用并复制密钥：https://www.retable.io/faq/how-to-create-new-api-keys。",
    },
  },
};
