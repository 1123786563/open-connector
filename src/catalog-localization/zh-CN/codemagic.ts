import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Codemagic",
  description: "应用自动构建与发布产物交付",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CM_API_TOKEN",
      description:
        "与 x-auth-token 请求头一起使用的 Codemagic 个人 API 令牌。请在团队 > 个人账户 > 集成 > Codemagic API > 显示下找到：https://docs.codemagic.io/rest-api/codemagic-rest-api/。",
    },
  },
};
