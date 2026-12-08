import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Qlty",
  description: "代码质量分析与项目问题追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "QLTY_API_TOKEN",
      description:
        "Qlty API 令牌，随 Authorization Bearer 请求头发送。从 Qlty 用户设置中生成 API 令牌：https://qlty.sh/user/settings/tokens",
    },
  },
};
