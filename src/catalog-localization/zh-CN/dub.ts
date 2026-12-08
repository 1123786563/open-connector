import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dub",
  description: "短链接、营销归因与链接数据分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "dub_xxxxxx",
      description:
        "Dub API 密钥，作为 Authorization 头中的 Bearer 令牌发送。可在 Dub 工作区设置中创建或查看 API 密钥：https://dub.co/docs/api-reference/authentication#api-keys。",
    },
  },
};
