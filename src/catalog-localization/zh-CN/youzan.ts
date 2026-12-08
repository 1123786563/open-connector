import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "有赞",
  description: "商家店铺运营、订单、库存与物流管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "粘贴你的有赞客户端 ID",
          description:
            "有赞自用应用的 Client ID。可在有赞云控制台中找到：https://doc.youzanyun.com/v2/doc/cloud/token/StTtweZjrirPBKknYjXcwNoynNh。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "粘贴你的有赞客户端密钥",
          description:
            "有赞自用应用的 Client Secret。可在有赞云控制台中与 Client ID 一同找到：https://doc.youzanyun.com/v2/doc/cloud/token/StTtweZjrirPBKknYjXcwNoynNh。",
        },
        grantId: {
          label: "店铺 ID (kdt_id)",
          placeholder: "123456",
          description: "授权给自用应用的有赞店铺 ID。查看如何查找 kdt_id：https://doc.youzanyun.com/v2/doc/kdt_id。",
        },
      },
    },
  },
};
