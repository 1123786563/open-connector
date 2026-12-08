import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Missive",
  description: "共享收件箱与客户沟通协作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "missive_pat-xxxxxxxx",
      description:
        "Missive 个人 API 令牌，通过 Authorization Bearer 头发送。在 Missive 偏好设置 > API 中创建：https://missiveapp.com/docs/developers/rest-api。",
    },
  },
};
