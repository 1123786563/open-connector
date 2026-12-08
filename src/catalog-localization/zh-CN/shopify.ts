import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shopify",
  description: "电商店铺商品、订单、客户与库存管理",
  auth: {
    custom_credential: {
      fields: {
        shopDomain: {
          label: "店铺域名",
          placeholder: "acme.myshopify.com",
          description:
            "店铺的 myshopify.com 域名。在与店铺相同的 Shopify 组织中创建应用，配置权限、发布版本并安装到店铺。官方教程：https://shopify.dev/docs/apps/build/dev-dashboard/create-apps-using-dev-dashboard",
        },
        clientId: {
          label: "Client ID",
          description:
            "已安装应用的 Client ID，可在 Shopify Dev Dashboard 的应用设置中获取：https://dev.shopify.com/。应用与店铺必须属于同一个 Shopify 组织。",
        },
        clientSecret: {
          label: "Client Secret",
          description:
            "与 Client ID 配对的 Client Secret，可在 https://dev.shopify.com/ 的应用设置中获取。Connector 通过 client credentials 流程自动获取和换发访问令牌。官方说明：https://shopify.dev/docs/apps/build/authentication-authorization/client-credentials-grant",
        },
      },
    },
    api_key: {
      label: "Admin API 访问令牌",
      placeholder: "shpat_...",
      description:
        "输入有效的 Shopify Admin API 访问令牌；不要填 Client ID。如果应用与店铺属于同一个 Shopify 组织，可使用自定义凭据连接，填写 Client ID 和 Client Secret，由 Connector 自动换发令牌。令牌说明：https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens",
    },
  },
};
