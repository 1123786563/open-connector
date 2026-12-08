import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ntfy",
  description: "面向应用与设备的主题式推送通知",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "tk_...",
      description:
        "ntfy 访问令牌，随 Authorization Bearer 请求头发送。使用 ntfy token 命令或在 ntfy Web 应用的账户部分创建令牌：https://docs.ntfy.sh/publish/#access-tokens",
    },
  },
};
