import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CaptainBI",
  description: "亚马逊卖家库存、业务指标与利润报表",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "APPID",
          placeholder: "CAPTAINBI_APPID",
          description:
            "用于 CaptainBI API 授权的 APPID。创建授权并从“授权 > Captain API”复制其 APPID：https://www.captainbi.com/amz_faq_list-216.html。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "CAPTAINBI_CLIENT_SECRET",
          description:
            "与 CaptainBI APPID 配对的密钥。可通过 https://www.captainbi.com/amz_faq_list-216.html 中描述的 API 授权创建或查看。",
        },
      },
    },
  },
};
