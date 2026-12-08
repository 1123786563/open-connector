import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Manatal",
  description: "招聘管理、候选人档案与职位匹配",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MANATAL_API_KEY",
      description:
        "Manatal API 令牌，用于 Authorization: Token <apiKey> 头。Manatal 表示开放 API 令牌需从其支持团队获取：https://developers.manatal.com/reference/getting-started。",
    },
  },
};
