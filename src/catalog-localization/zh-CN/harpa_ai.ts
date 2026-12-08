import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HARPA AI",
  description: "结合网页提取与 AI 指令的浏览器自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HARPA_API_KEY",
      description:
        "HARPA GRID API 密钥，用作 Bearer 令牌。在 HARPA AI Chrome 扩展的 AUTOMATE 页面启用 Remote-Control Browser 后创建：https://harpa.ai/grid/browser-automation-node-setup。",
    },
  },
};
