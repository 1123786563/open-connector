import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LaunchDarkly",
  description: "功能开关与定向软件发布管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "api-xxxxxxxxxxxxxxxx",
      description:
        "LaunchDarkly 个人或服务访问令牌，随 Authorization 请求头发送。按照文档说明在 Authorization 页面创建：https://launchdarkly.com/docs/home/account/api-create。",
    },
  },
};
