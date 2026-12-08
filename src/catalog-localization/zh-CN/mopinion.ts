import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mopinion",
  description: "数字渠道客户反馈收集与问卷分析",
  auth: {
    custom_credential: {
      fields: {
        publicKey: {
          label: "公共密钥",
          placeholder: "public_key",
          description:
            "Mopinion 公钥，用作签名 API 请求中的应用程序标识符。在 Mopinion Suite 的“设置 > Feedback Api”或“集成 > Feedback API”下创建或查看 API 凭据：https://developer.mopinion.com/api/。",
        },
        signatureToken: {
          label: "签名令牌",
          placeholder: "signature_token",
          description:
            "Mopinion 签名令牌，用于创建 x-auth-token 的 HMAC 值。在 Mopinion Suite 的“设置 > Feedback Api”或“集成 > Feedback API”下创建或查看 API 凭据：https://developer.mopinion.com/api/。",
        },
      },
    },
  },
};
