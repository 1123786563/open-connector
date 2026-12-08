import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "1Password Events API",
  description: "密码保险库审计、使用与登录报告",
  auth: {
    api_key: {
      label: "Events API Bearer 令牌",
      placeholder: "ops_...",
      description:
        "1Password Events Reporting Bearer 令牌，通过 Authorization: Bearer 请求头发送。在 1Password 中创建 Events Reporting 集成并复制其 Bearer 令牌：https://www.1password.dev/events-api/get-started。",
    },
  },
};
