import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "App Store Server API",
  description: "应用内购买交易与订阅生命周期记录",
  auth: {
    custom_credential: {
      fields: {
        issuerId: {
          label: "Issuer ID",
          placeholder: "57246542-96fe-1a63-e053-0824d011072a",
          description:
            "在 App Store Connect 的用户和访问 (Users and Access) > 集成 (Integrations) > 密钥 (Keys) > 应用内购买 (In-App Purchase) 页面中，显示在密钥列表上方的 Issuer ID：https://appstoreconnect.apple.com/access/integrations",
        },
        keyId: {
          label: "Key ID",
          placeholder: "2X9R4HXF34",
          description:
            "在 App Store Connect 的用户和访问 (Users and Access) > 集成 (Integrations) > 密钥 (Keys) > 应用内购买 (In-App Purchase) 页面中，显示在应用内购买密钥旁的密钥标识符：https://appstoreconnect.apple.com/access/integrations",
        },
        privateKey: {
          label: "私钥 (.p8)",
          placeholder: "-----BEGIN PRIVATE KEY-----",
          description:
            "创建应用内购买密钥时下载的 SubscriptionKey_<KEYID>.p8 文件的完整内容，即包含 EC P-256 密钥的 PKCS#8 PEM。Apple 只提供一次下载机会，App Store Connect API 密钥在这里不可用。接受转义后的 \\n 换行。它仅用于在本地签发短期 ES256 令牌，绝不会发送给 Apple。如何创建密钥：https://developer.apple.com/documentation/appstoreserverapi/creating-api-keys-to-authorize-api-requests",
        },
        bundleId: {
          label: "Bundle ID",
          placeholder: "com.example.myapp",
          description:
            "本连接所操作 App 的 bundle ID，例如 com.example.myapp。每个令牌都只为这一个 App 签发，因此一个 App 建一条连接。",
        },
        environment: {
          label: "环境",
          placeholder: "production",
          description:
            "请求要打到哪一个 App Store 服务器：production 表示线上 App Store (api.storekit.apple.com)，sandbox 表示 TestFlight 与沙盒购买 (api.storekit-sandbox.apple.com)。一笔交易只存在于其中一个环境，因此一个环境建一条连接。",
        },
      },
    },
  },
};
