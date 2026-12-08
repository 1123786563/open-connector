import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ContactOut",
  description: "职业联系人查找、资料补全与邮箱验证",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CONTACTOUT_API_TOKEN",
      description:
        "ContactOut API 令牌，通过 token 请求头发送。ContactOut 要求用户从官方 API 文档申请 API 访问权限：https://api.contactout.com/。",
    },
  },
};
