import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Glyphic",
  description: "销售通话分析、片段与销售手册管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GLYPHIC_API_KEY",
      description:
        "Glyphic Airspeed API 密钥，通过 X-API-Key 请求头发送。请在 https://app.goairspeed.com/settings/api 的 Airspeed API 设置中创建，并查看官方 API 文档：https://api.glyphic.ai/docs。",
    },
  },
};
