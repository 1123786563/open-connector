import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lazada",
  description: "管理 Lazada 卖家店铺、商品、库存、价格、订单、履约与结算",
  auth: {
    oauth2: {
      fields: {
        country: {
          label: "默认站点国家",
          placeholder: "SG",
          description:
            "在 https://open.lazada.com/ 创建应用并登记连接器回调地址，将 App Key 填为 Client ID、App Secret 填为 Client Secret。选择请求默认使用的站点国家：SG、MY、TH、VN、ID 或 PH（默认 SG）。跨境账号可在单次 action 中覆盖 country。",
        },
      },
    },
  },
};
