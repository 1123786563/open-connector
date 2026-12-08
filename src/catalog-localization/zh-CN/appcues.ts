import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Appcues",
  description: "应用内新用户引导与产品使用指导",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APPCUES_API_KEY",
      description:
        "Appcues 公共 API 密钥，用作 HTTP Basic 用户名。可在 Appcues Studio 中创建 API 密钥和 API Secret：https://studio.appcues.com/settings/keys",
    },
  },
};
