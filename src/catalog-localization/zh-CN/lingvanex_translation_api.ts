import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lingvanex 翻译 API",
  description: "文本翻译与自动语言识别",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LINGVANEX_API_KEY",
      description:
        "Lingvanex Translation API 密钥，作为 key 查询参数传递。在 Lingvanex 仪表板中创建或查看您的密钥：https://account.lingvanex.com/dashboard/。",
    },
  },
};
