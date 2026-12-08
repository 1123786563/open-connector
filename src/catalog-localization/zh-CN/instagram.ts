import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Instagram",
  description: "照片视频分享与专业账号成效分析",
  auth: {
    oauth2: {
      fields: {
        loginMode: {
          label: "登录模式",
          description: "Meta Unified Login 使用 unified，已有 Instagram Login 应用使用 instagram；默认为 instagram。",
        },
        configId: {
          label: "Facebook Login for Business 配置 ID",
          description:
            "unified 模式必填。在 https://developers.facebook.com/apps/ 创建标记为 Instagram Login Compatible 的配置，使用同一 Meta App 的 ID 和密钥。",
        },
        instagramAccountId: {
          label: "Instagram 账号 ID",
          description: "Unified Login 授权多个账号时选择其中一个账号 ID；仅有一个账号时可省略。",
        },
      },
    },
  },
};
