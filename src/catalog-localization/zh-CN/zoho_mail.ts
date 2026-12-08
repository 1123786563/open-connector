import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zoho Mail",
  description: "搜索和阅读邮件、发送回复并整理 Zoho 邮箱",
  auth: {
    oauth2: {
      fields: {
        dataCenter: {
          label: "数据中心",
          description:
            "Zoho Mail 账户所在的数据中心域名：zoho.com、zoho.eu、zoho.in、zoho.com.au、zoho.jp、zohocloud.ca、zoho.com.cn、zoho.ae、zoho.sa、zoho.uk 或 zoho.sg。平台管理员应启用 Multi DC，并为各数据中心使用相同的 OAuth 凭据。",
        },
      },
    },
  },
};
