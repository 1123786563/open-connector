import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Oomnitza",
  description: "企业技术资产清单与用户档案",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "OOMNITZA_API_TOKEN",
      description:
        "Oomnitza API 令牌，随 Authorization2 请求头发送。在 Oomnitza 实例的 Configuration > Security > API tokens 中创建：https://oomnitza.zendesk.com/hc/en-us/articles/360049276794。",
    },
  },
};
