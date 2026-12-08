import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ortto",
  description: "客户数据管理与营销自动化",
  auth: {
    api_key: {
      label: "自定义 API 密钥",
      placeholder: "ORTTO_API_KEY",
      description:
        "Ortto 自定义 API 密钥，通过 X-Api-Key 头发送。在 Ortto 中创建自定义 API 数据源以获取密钥：https://help.ortto.com/user/latest/data-sources/configuring-a-new-data-source/other-integrations/custom-api.html。",
    },
  },
};
