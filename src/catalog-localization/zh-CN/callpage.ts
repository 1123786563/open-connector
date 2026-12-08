import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CallPage",
  description: "网站客户回拨请求与通话管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CALLPAGE_API_TOKEN",
      description:
        "CallPage API 令牌，通过 Authorization 请求头发送。在 CallPage 仪表板的 API 设置中生成或查看：https://core.callpage.io/settings/api",
    },
  },
};
