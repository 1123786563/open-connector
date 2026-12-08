import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DigitalOcean",
  description: "云服务器、应用、数据库与网络基础设施",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "dop_v1_...",
      description:
        "DigitalOcean 个人访问令牌，用于 Authorization Bearer 请求头。按照 https://docs.digitalocean.com/reference/api/create-personal-access-token/ 创建。",
    },
  },
};
