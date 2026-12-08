import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailercloud",
  description: "邮件营销列表与可定制联系人档案",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAILERCLOUD_API_KEY",
      description:
        "Mailercloud API 密钥，随 Authorization 请求头发送。从 Mailercloud 仪表板的“集成 > API 密钥”下生成或管理 API 密钥：https://support.mailercloud.com/en/articles/11452670-mcp-server-setup。",
    },
  },
};
