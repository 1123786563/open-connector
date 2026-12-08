import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "U301",
  description: "自定义域名短链接与网址管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "uat_...",
      description:
        "U301 API 密钥，通过 Authorization Bearer 请求头发送。在 U301 仪表盘中创建：https://u301.com/app/api-key",
    },
  },
};
