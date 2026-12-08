import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dropcontact",
  description: "企业联系人资料补全与职业邮箱查找",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DROPCONTACT_API_KEY",
      description:
        "Dropcontact 访问令牌，随 X-Access-Token 头发送。订阅 API 访问权限并通过官方开发者文档获取令牌：https://developer.dropcontact.com/。",
    },
  },
};
