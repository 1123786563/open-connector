import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shotstack",
  description: "根据编辑指令自动渲染视频、图片与音频",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_SHOTSTACK_API_KEY",
      description:
        "通过 x-api-key 请求头发送的 Shotstack API 密钥。可在 Shotstack 仪表盘创建或复制 API 密钥：https://dashboard.shotstack.io/。",
    },
  },
};
