import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LeadMagic",
  description: "商务联系人发现与企业数据补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LEADMAGIC_API_KEY",
      description:
        "LeadMagic API 密钥，与 X-API-Key 请求头一起使用。在 LeadMagic 账户设置中创建或查看：https://app.leadmagic.io/settings/api。",
    },
  },
};
