import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "App Store Connect",
  description: "App Store 应用管理、测试与用户评论处理",
  auth: {
    custom_credential: {
      fields: {
        keyId: {
          label: "Key ID",
          placeholder: "2X9R4HXF34",
          description:
            "在 App Store Connect 的用户和访问 (Users and Access) > 集成 (Integrations) > App Store Connect API (团队密钥) 页面中显示在 API 密钥旁的密钥标识符；如果使用个人 API 密钥 (Individual API Key)，则显示在你的用户个人资料中：https://appstoreconnect.apple.com/access/integrations/api",
        },
        issuerId: {
          label: "Issuer ID",
          placeholder: "57246542-96fe-1a63-e053-0824d011072a",
          description:
            "在 App Store Connect 的用户和访问 (Users and Access) > 集成 (Integrations) > App Store Connect API 页面中，显示在团队密钥列表上方的 Issuer ID。团队密钥必填。使用个人 API 密钥 (Individual API Key) 时留空，该类密钥仅凭密钥本身进行鉴权：https://appstoreconnect.apple.com/access/integrations/api",
        },
        privateKey: {
          label: "私钥 (.p8)",
          placeholder: "-----BEGIN PRIVATE KEY-----",
          description:
            "创建密钥时下载的 AuthKey_<KEYID>.p8 文件的完整内容，即包含 EC P-256 密钥的 PKCS#8 PEM。Apple 只提供一次下载机会。接受转义后的 \\n 换行。它仅用于在本地签发短期 ES256 令牌，绝不会发送给 Apple。如何创建密钥：https://developer.apple.com/documentation/appstoreconnectapi/creating-api-keys-for-app-store-connect-api",
        },
      },
    },
  },
};
