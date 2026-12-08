import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apple 地图",
  description: "地点搜索、地理编码、路线与出行估算",
  auth: {
    custom_credential: {
      fields: {
        teamId: {
          label: "Team ID",
          placeholder: "DEF123GHIJ",
          description:
            "你的 Apple Developer 账号的 10 位 Team ID，作为本连接器所签令牌的签发方 (issuer)。可在 Apple Developer 账号的会员资格详情 (Membership details) 中找到：https://developer.apple.com/account",
        },
        keyId: {
          label: "Key ID",
          placeholder: "ABC123DEFG",
          description:
            "一把已启用 MapKit JS 服务并关联了 Maps ID 的私钥的 10 位标识符，显示在 Apple Developer 账号的密钥 (Keys) 列表中：https://developer.apple.com/account/resources/authkeys/list",
        },
        privateKey: {
          label: "私钥 (.p8)",
          placeholder: "-----BEGIN PRIVATE KEY-----",
          description:
            "创建密钥时下载的 AuthKey_<KEYID>.p8 文件的完整内容，即包含 EC P-256 密钥的 PKCS#8 PEM。Apple 只提供一次下载机会。接受转义后的 \\n 换行。它仅用于在本地签发短期 ES256 令牌，绝不会发送给 Apple。如何创建 Maps ID 和私钥：https://developer.apple.com/documentation/applemapsserverapi/creating-a-maps-identifier-and-a-private-key",
        },
      },
    },
  },
};
