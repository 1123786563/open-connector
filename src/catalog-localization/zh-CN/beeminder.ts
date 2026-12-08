import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Beeminder",
  description: "以量化进度记录跟踪个人目标",
  auth: {
    api_key: {
      label: "认证令牌",
      placeholder: "BEEMINDER_AUTH_TOKEN",
      description:
        "Beeminder 个人认证令牌，作为 auth_token 传递。登录后在 https://www.beeminder.com/api/v1/auth_token.json 查看或创建。",
    },
  },
};
