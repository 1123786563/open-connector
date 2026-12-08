import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Winston AI",
  description: "AI 生成文本检测与抄袭分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WINSTON_AI_API_KEY",
      description:
        "在 Authorization 头中用作 Bearer 令牌的 Winston AI API 密钥。在 https://dev.gowinston.ai/ 的 Winston AI 开发者仪表板中创建或查看 API 密钥。",
    },
  },
};
