import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Klangio",
  description: "AI 音乐转谱、和弦分析与音轨分离",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KLANGIO_API_KEY",
      description:
        "Klangio API 密钥随 kl-api-key 请求头发送。请在官方 Klangio API 页面申请 API 访问权限：https://klang.io/api/。",
    },
  },
};
