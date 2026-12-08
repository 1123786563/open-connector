import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tanium",
  description: "企业终端可见性、安全与设备管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "token-...",
      description:
        "Tanium API 令牌在 session 标头中发送。在管理 > 权限 > API 令牌中创建 API 令牌，或参见 https://help.tanium.com/bundle/ug_console_cloud/page/platform_user/console_api_tokens.html。",
    },
  },
};
