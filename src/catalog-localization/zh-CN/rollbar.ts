import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rollbar",
  description: "应用错误追踪与故障发生记录分析",
  auth: {
    api_key: {
      label: "项目访问令牌",
      placeholder: "rollbar_project_access_token",
      description:
        "Rollbar 项目访问令牌，通过 X-Rollbar-Access-Token 请求头发送。首次使用时，请从“项目 > 设置 > 项目访问令牌”中选择具有读取权限的项目令牌：https://docs.rollbar.com/docs/access-tokens",
    },
  },
};
