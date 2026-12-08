import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Genderize",
  description: "基于姓名统计信息的性别估计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GENDERIZE_API_KEY",
      description:
        "Genderize API 密钥，通过 apikey 查询参数传递。请在 https://genderize.io/register 注册免费密钥，并从 https://genderize.io/store 管理。",
    },
  },
};
