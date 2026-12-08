import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chorus",
  description: "销售对话分析与客户互动洞察",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "abcdefghijklmnopqrstuvwxyz0123456789",
      description:
        "Chorus API 令牌，作为原始 Authorization 请求头值发送。在您的角色具有 API 访问权限后，从 Chorus 应用程序的“个人设置”中生成。",
    },
  },
};
