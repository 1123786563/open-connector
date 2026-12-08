import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Campaign Cleaner",
  description: "邮件 HTML 清理与营销内容质量分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cc_live_xxxxxxxxxxxxx",
      description:
        "Campaign Cleaner API 密钥，通过 X-CC-API-Key 请求头发送。可在官方 Campaign Cleaner 控制台的“API 管理 > API 密钥”中管理：https://docs.campaigncleaner.com/management/api-management",
    },
  },
};
