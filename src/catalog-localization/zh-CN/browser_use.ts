import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Browser Use",
  description: "面向智能体网页任务的云端浏览器自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bu_...",
      description:
        "Browser Use Cloud API 密钥，通过 X-Browser-Use-API-Key 头发送。从 https://cloud.browser-use.com/settings?tab=api-keys&new=1 创建一个。",
    },
  },
};
