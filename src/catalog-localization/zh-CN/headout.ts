import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Headout",
  description: "旅游体验、景点门票与预订库存管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pk_...",
      description:
        "用于 Headout-Auth 头的 Headout API 密钥。在官方联盟平台注册后，将通过电子邮件接收生产和测试密钥：https://partner.headout.com/affiliate",
    },
  },
};
