import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RealPhoneValidation",
  description: "电话号码验证与来电者信息补全",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "REALPHONEVALIDATION_API_TOKEN",
      description:
        "RealPhoneValidation API 令牌，作为 token 查询参数传递。可在 RealValidation 账户的验证页面获取或重新生成：https://my.realvalidation.com/",
    },
  },
};
