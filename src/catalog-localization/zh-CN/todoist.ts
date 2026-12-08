import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Todoist",
  description: "通过项目清单组织个人与共享任务",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "todoist_access_token",
      description:
        "Todoist 访问令牌，随 Authorization Bearer 请求头发送。可以是 OAuth 访问令牌或来自设置 > 集成 > 开发者的个人 API 令牌：https://www.todoist.com/help/articles/find-your-api-token-Jpzx9IIlB。",
    },
  },
};
