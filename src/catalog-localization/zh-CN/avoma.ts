import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Avoma",
  description: "会议录音、AI 笔记与会话转写",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLIENT_KEY:CLIENT_SECRET",
      description:
        "Avoma API 密钥，作为 Bearer 令牌发送。管理员可在 Avoma 的“设置 > 组织 > 开发者”中创建或复制作用域 API 密钥：https://help.avoma.com/api-integration-for-avoma。",
    },
  },
};
