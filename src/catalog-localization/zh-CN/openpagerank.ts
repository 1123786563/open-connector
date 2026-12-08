import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenPageRank",
  description: "用于网站比较的域名权重评分",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPENPAGERANK_API_KEY",
      description:
        "随 API-OPR 头发送的 OpenPageRank API 密钥。可从 OpenPageRank 注册页面免费获取 API 访问权限：https://www.domcop.com/openpagerank/auth/signup。",
    },
  },
};
