import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stack Internal",
  description: "通过问答分享团队内部知识",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "STACK_INTERNAL_PAT",
      description:
        "Stack Internal 个人访问令牌，通过 Authorization Bearer 请求头发送。可从头像菜单中的“账户设置 > 个人访问令牌”创建：https://api.stackoverflowteams.com/docs/authentication",
    },
  },
};
