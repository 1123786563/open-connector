import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nimble",
  description: "以关系为核心的 CRM 与商务联系人整理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "nimble_api_key",
      description:
        "Nimble API 密钥，作为 Bearer 令牌发送。账户管理员可以在 Nimble 的设置 > API 令牌中生成：https://support.nimble.com/en/articles/822159-generate-an-api-key-to-access-the-nimble-api",
    },
  },
};
