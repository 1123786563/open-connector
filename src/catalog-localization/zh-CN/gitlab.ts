import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GitLab",
  description: "源代码管理与软件交付协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "glpat-xxxxxxxxxxxxxxxxxxxx",
      description:
        "GitLab 个人访问令牌，随 PRIVATE-TOKEN 请求头发送。在 GitLab 用户偏好设置中的“访问令牌”下创建：https://gitlab.com/-/user_settings/personal_access_tokens。",
    },
  },
};
