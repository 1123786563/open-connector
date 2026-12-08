import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SwaggerHub",
  description: "协作式 API 规范托管与定义查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "swaggerhub_api_key",
      description:
        "SwaggerHub 个人 API 密钥，通过 Authorization 请求头发送，无需 Bearer 前缀。可在 SwaggerHub 账户设置中找到：https://support.smartbear.com/swaggerhub/docs/en/account-settings/account-settings-for-saas-users.html",
    },
  },
};
