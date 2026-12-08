import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Have I Been Pwned",
  description: "数据泄露查询与邮箱暴露检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HIBP_API_KEY",
      description:
        "Have I Been Pwned API 密钥，随 hibp-api-key 请求头发送。可在官方 API 密钥页面购买或查看：https://haveibeenpwned.com/API/Key。",
    },
  },
};
