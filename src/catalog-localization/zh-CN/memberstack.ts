import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Memberstack",
  description: "网站会员账户与订阅访问管理",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "MEMBERSTACK_SECRET_KEY",
      description:
        "Memberstack 密钥，通过 x-api-key 请求头发送。在 Memberstack 仪表板的“开发工具 -> 密钥和 ID”下查看和管理密钥：https://app.memberstack.com/",
    },
  },
};
