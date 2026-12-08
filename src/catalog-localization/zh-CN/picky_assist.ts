import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Picky Assist",
  description: "跨客户沟通渠道的企业消息自动化",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "PICKY_API_TOKEN",
      description:
        "Picky Assist V4 项目 API token。在 Settings > Developers > API 创建：https://app.pickyassist.com/settings/developers/api。套餐须包含 API 访问权限。",
    },
  },
};
