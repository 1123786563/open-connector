import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Octen",
  description: "网页研究、多模态 AI 与媒体生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Octen API 密钥",
      description:
        "在 https://octen.ai/platform/api-keys 创建密钥，通过 x-api-key 发送。连接时执行最小文本 embedding 请求，可能消耗少量额度。视频搜索需要 beta 权限。",
    },
  },
};
