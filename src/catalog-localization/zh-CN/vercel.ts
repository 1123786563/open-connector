import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vercel",
  description: "网页应用托管、预览与生产部署",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "access_token",
      description:
        "用于 Authorization Bearer 头的 Vercel 个人访问令牌。在你的账户令牌设置中创建：https://vercel.com/guides/how-do-i-use-a-vercel-api-access-token。",
    },
  },
};
