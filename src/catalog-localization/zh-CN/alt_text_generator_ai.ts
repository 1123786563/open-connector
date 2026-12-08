import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Alt Text Generator AI",
  description: "根据图片链接自动生成图片替代文本",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "Alt Text Generator AI 密钥，作为 wpkey JSON 字段发送。创建账户并从仪表板复制密钥：https://alttextgeneratorai.com/dashboard",
    },
  },
};
