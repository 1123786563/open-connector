import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apple Ads",
  description: "Apple 服务中的广告活动投放与管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "Client ID",
          placeholder: "SEARCHADS.aeb3ef5f-0c5a-4f2a-99c8-fca83f25a9",
          description:
            "在 Apple Ads 后台保存公钥后，账户设置 (Account Settings) > API 页面的凭证区块中显示的 clientId，它是 client secret 的 sub 声明。如何生成密钥对并查看这些凭证：https://developer.apple.com/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api",
        },
        teamId: {
          label: "Team ID",
          placeholder: "SEARCHADS.hgw3ef3p-0w7a-8a2n-77c8-scv83f25a7",
          description:
            "在 Apple Ads 后台账户设置 (Account Settings) > API 页面中与 clientId 并列显示的 teamId，它是 client secret 的 iss 声明：https://developer.apple.com/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api",
        },
        keyId: {
          label: "Key ID",
          placeholder: "a273d0d3-4d9e-458c-a173-0db8619ca7d7",
          description:
            "上传公钥后与 clientId、teamId 一同显示的 keyId，它会成为 client secret 的 kid 头部：https://developer.apple.com/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api",
        },
        privateKey: {
          label: "私钥 (PEM)",
          placeholder: "-----BEGIN EC PRIVATE KEY-----",
          description:
            "与上传到 Apple Ads 的公钥配对的 EC P-256 私钥全文，即 openssl ecparam -genkey -name prime256v1 生成的内容。-----BEGIN EC PRIVATE KEY----- 和 -----BEGIN PRIVATE KEY----- 两种 PEM 都接受，转义后的 \\n 换行会被还原。它绝不会离开 connector：只用于在本地签发短期的 ES256 client secret 来换取 access token。如何生成并上传密钥对：https://developer.apple.com/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api",
        },
        adAccountId: {
          label: "广告账户 ID",
          placeholder: "123456789",
          description:
            "本连接的默认广告账户，可选，会作为 X-AP-Context 头发送。连接完成后调用 GET /v1/acls，或运行 get_user_acls action，可以列出该 API 用户能访问的广告账户。留空则改为在每个 action 的输入里传 adAccountId：https://developer.apple.com/documentation/apple-ads-platform-api/access-overview",
        },
      },
    },
  },
};
