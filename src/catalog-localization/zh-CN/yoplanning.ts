import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "YoPlanning",
  description: "活动排期、可用时段与可预订资源管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_YOPLANNING_API_TOKEN",
      description:
        "YoPlanning API 令牌，放在 Authorization 请求头中发送。登录后从设置 > 高级中请求；参见官方认证指南：https://yoplanning.pro/api/v3.1/docs/#auth。",
    },
  },
};
