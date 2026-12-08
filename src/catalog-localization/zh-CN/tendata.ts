import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tendata（腾道）",
  description: "用于国际贸易研究的贸易、企业和联系人数据",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "用于获取短期访问令牌的腾道 API 密钥。请联系腾道销售获取密钥并确认数据服务范围：https://open-api.tendata.cn/auth.html。",
    },
  },
};
