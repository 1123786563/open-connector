import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "UnifAPI",
  description: "网页渲染、社交数据与搜索可见性情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "UNIFAPI_API_KEY",
      description:
        "UnifAPI API 密钥，用于 Authorization: Bearer <apiKey> 请求头。登录并在 UnifAPI 控制台创建 API 密钥：https://api.unifapi.com/sign-in。",
    },
  },
};
