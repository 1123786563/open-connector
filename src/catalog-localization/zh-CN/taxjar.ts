import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TaxJar",
  description: "销售税计算、税率查询与申报记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TAXJAR_API_KEY",
      description:
        "TaxJar API 令牌作为 Bearer 令牌发送。从 TaxJar 打开账户 > TaxJar API 获取：https://app.taxjar.com/account#api-access。",
    },
  },
};
