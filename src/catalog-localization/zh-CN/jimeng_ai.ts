import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "即梦 AI",
  description: "AI 图像与视频生成及编辑",
  auth: {
    custom_credential: {
      fields: {
        accessKeyId: {
          label: "访问密钥 ID",
          placeholder: "AKLT...",
          description:
            "用于签署 Jimeng AI 请求的火山引擎访问密钥 ID。可在火山引擎访问密钥管理中创建或管理访问密钥：https://console.volcengine.com/iam/keymanage/。",
        },
        secretAccessKey: {
          label: "秘密访问密钥",
          placeholder: "您的火山引擎秘密访问密钥",
          description:
            "与访问密钥 ID 配对的火山引擎秘密访问密钥。火山引擎在创建或管理密钥时显示：https://www.volcengine.com/docs/6291/65568。",
        },
        sessionToken: {
          label: "会话令牌",
          placeholder: "可选的 STS 会话令牌",
          description: "用于 STS 凭据的可选火山引擎临时安全令牌。",
        },
      },
    },
  },
};
