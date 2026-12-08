import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PartnerStack",
  description: "合作伙伴生态管理与推荐销售跟踪",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "PARTNERSTACK_SECRET_KEY",
      description:
        "PartnerStack 密钥，用作 Basic Auth 密码。在 Vendor 仪表板的设置 > 集成 > PartnerStack API 密钥中查找公钥和密钥：https://docs.partnerstack.com/reference/auth",
    },
  },
};
