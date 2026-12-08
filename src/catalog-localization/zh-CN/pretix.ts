import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "pretix",
  description: "活动票务销售与参会订单管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pretix 团队 API 令牌",
      description:
        "团队级 pretix API 令牌，随 Authorization 请求头发送。在组织者设置的团队成员列表下方创建一个：https://docs.pretix.eu/dev/api/tokenauth.html。",
    },
  },
};
