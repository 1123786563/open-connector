import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WooCommerce",
  description: "WordPress 网店、商品与订单管理",
  auth: {
    custom_credential: {
      fields: {
        storeUrl: {
          label: "商店 URL",
          placeholder: "https://example.com",
          description:
            "WooCommerce 商店 URL，用作 REST API 主机。请使用安装了 WooCommerce 的 WordPress 站点的 HTTPS URL。",
        },
        consumerKey: {
          label: "消费者密钥",
          placeholder: "ck_...",
          description:
            "用作 Basic Auth 用户名的 WooCommerce REST API 消费者密钥。在 WordPress 管理后台的“WooCommerce > 设置 > 高级 > REST API”中创建密钥：https://woocommerce.com/document/woocommerce-rest-api/。",
        },
        consumerSecret: {
          label: "Consumer Secret",
          placeholder: "cs_...",
          description:
            "用作 Basic Auth 密码的 WooCommerce REST API Consumer Secret。在 WordPress 管理后台创建或查看 REST API 密钥时复制：https://woocommerce.com/document/woocommerce-rest-api/。",
        },
        wordpressUsername: {
          label: "WordPress 用户名",
          placeholder: "admin",
          description:
            "可选的 WordPress 用户名，仅用于通过 WordPress REST API 上传媒体。请使用具有上传媒体权限的 WordPress 用户。",
        },
        wordpressApplicationPassword: {
          label: "WordPress 应用程序密码",
          placeholder: "xxxx xxxx xxxx xxxx xxxx xxxx",
          description:
            "可选的 WordPress 应用程序密码，仅用于通过 /wp-json/wp/v2/media 上传媒体。可在 WordPress 用户个人资料的“应用程序密码”中创建。",
        },
      },
    },
  },
};
