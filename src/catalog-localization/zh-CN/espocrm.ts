import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EspoCRM",
  description: "支持自定义业务记录的客户关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "API_KEY_COPIED_FROM_THE_USER_DETAIL_VIEW",
      description:
        "EspoCRM API 密钥，通过 X-Api-Key 请求头发送。请在管理 > API 用户中创建 API 用户，并从该用户的详情视图复制 API 密钥：https://docs.espocrm.com/development/api/",
    },
  },
};
