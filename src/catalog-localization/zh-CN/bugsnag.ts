import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bugsnag",
  description: "应用错误监控与发布版本健康诊断",
  auth: {
    api_key: {
      label: "个人认证令牌",
      placeholder: "your_bugsnag_personal_auth_token",
      description:
        "Bugsnag 个人认证令牌，使用 token 前缀通过 Authorization 请求头发送。登录后在 Bugsnag 项目概览页面找到：https://app.bugsnag.com/。",
    },
  },
};
