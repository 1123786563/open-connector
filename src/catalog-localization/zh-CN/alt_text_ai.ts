import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AltText.ai",
  description: "用于无障碍访问与 SEO 的图片替代文本生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ALT_TEXT_AI_API_KEY",
      description:
        "AltText.ai API 密钥，通过 X-API-Key 请求头发送。在你的 AltText.ai 账户中创建或查看 API 密钥：https://alttext.ai/account/api_keys。",
    },
  },
};
