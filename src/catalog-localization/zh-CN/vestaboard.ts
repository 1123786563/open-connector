import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vestaboard",
  description: "联网显示板消息与可配置视觉转场",
  auth: {
    api_key: {
      label: "云 API 令牌",
      placeholder: "vestaboard_cloud_api_token",
      description:
        "随 X-Vestaboard-Token 头发送的 Vestaboard Cloud API 令牌。在 Vestaboard Web 应用的 API 选项卡或移动应用的“设置 / 高级设置”中创建：https://docs.vestaboard.com/docs/read-write-api/authentication。",
    },
  },
};
