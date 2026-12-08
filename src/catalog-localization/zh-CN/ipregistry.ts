import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ipregistry",
  description: "IP 情报、自治系统查询与客户端标识解析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IPREGISTRY_API_KEY",
      description:
        "用于认证请求的 Ipregistry API 密钥。在 https://dashboard.ipregistry.co/signin?redirect=/keys 查看和管理密钥。",
    },
  },
};
