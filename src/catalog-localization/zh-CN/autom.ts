import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Autom",
  description: "支持地域与语言筛选的搜索基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AUTOM_API_KEY",
      description:
        "Autom API 密钥，通过 x-api-key 请求头发送。可在 Autom 控制台的 API 密钥页面创建或复制：https://app.autom.dev/",
    },
  },
};
