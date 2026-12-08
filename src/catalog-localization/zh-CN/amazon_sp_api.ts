import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amazon Selling Partner API",
  description: "搜索亚马逊商品目录、维护卖家 Listing、查看 FBA 库存",
  auth: {
    oauth2: {
      fields: {
        applicationId: {
          label: "SP-API 应用 ID",
          placeholder: "amzn1.sellerapps.app.…",
          description:
            "填写 SP-API 应用 ID，并在 OAuth 客户端字段中填写同一应用的 LWA Client ID 和 Client Secret。在 https://solutionproviderportal.amazon.com/ 的 Develop Apps 页面获取这些信息。将连接器回调地址登记为应用的 OAuth Redirect URI。请使用已发布或草稿状态的公开应用；私有应用的自授权不使用此授权流程。",
        },
        country: {
          label: "Seller Central 国家",
          description:
            "选择登录 Seller Central 使用的国家：US、CA、MX、BR、ES、UK、FR、DE、IT、IE、BE、NL、SE、ZA、PL、EG、TR、SA、AE、IN、SG、AU 或 JP。系统会自动选择 API 区域。不同销售区域需要分别连接。",
        },
        version: {
          label: "草稿应用版本",
          placeholder: "beta",
          description: "授权草稿应用时填写 beta，已发布应用留空。",
        },
      },
    },
  },
};
