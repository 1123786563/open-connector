import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lob",
  description: "地址验证与自动化直邮服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "live_...",
      description:
        "Lob API 密钥，与 HTTP Basic 认证一起使用。在 Lob 仪表板的“设置 > API 密钥”下创建或查看 API 密钥：https://dashboard.lob.com/#/settings/api-keys。",
    },
  },
};
