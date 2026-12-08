import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gem",
  description: "招聘客户关系与候选人沟通管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GEM_API_KEY",
      description:
        "Gem 团队 API 密钥，通过 X-API-Key 请求头发送。团队管理员可在 Gem 团队设置中创建 API 密钥：https://www.gem.com/admin。",
    },
  },
};
