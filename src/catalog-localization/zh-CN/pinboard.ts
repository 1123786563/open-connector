import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pinboard",
  description: "个人书签、标签与稍后阅读列表",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "username:TOKEN",
      description:
        "Pinboard API 令牌，格式为 username:TOKEN，作为 auth_token 查询参数发送。用户可以在 Pinboard 密码设置页面找到它：https://pinboard.in/settings/password。",
    },
  },
};
