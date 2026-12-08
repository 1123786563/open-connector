import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "APIVerve",
  description: "面向应用开发的参考数据与处理工具",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APIVERVE_API_KEY",
      description:
        "APIVerve API 密钥，通过 X-API-Key 请求头传递。在 https://dashboard.apiverve.com/signup 免费注册账号，然后在 https://dashboard.apiverve.com 的 API Keys 部分找到密钥。",
    },
  },
};
