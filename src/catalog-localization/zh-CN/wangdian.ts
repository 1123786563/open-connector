import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "旺店 ERP",
  description: "电商店铺、商品与仓储库存的 ERP 管理",
  auth: {
    custom_credential: {
      fields: {
        sid: {
          label: "SID",
          placeholder: "你的旺店通卖家账号",
          description:
            "购买旺店通 ERP 时分配的卖家账号。使用你的生产应用凭证查看，或咨询 ERP 购买者：https://open.wangdian.cn/open/guide?path=guide_jkgf",
        },
        appKey: {
          label: "AppKey",
          placeholder: "你的旺店通 AppKey",
          description:
            "在旺店通开放平台的自助集成 > 应用管理中创建的生产应用 AppKey：https://open.wangdian.cn/open/guide?path=guide_kfzn",
        },
        appSecret: {
          label: "AppSecret",
          placeholder: "你的旺店通 AppSecret",
          description:
            "与旺店通开放平台应用管理中的 AppKey 配对的生产 AppSecret。它仅用于签名请求，绝不会发送给旺店通：https://open.wangdian.cn/open/guide?path=guide_signsf",
        },
      },
    },
  },
};
