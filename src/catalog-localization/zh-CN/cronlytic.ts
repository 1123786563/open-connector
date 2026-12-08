import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cronlytic",
  description: "按计划发送 HTTP 请求并记录执行日志",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CRONLYTIC_API_KEY",
      description: "在 https://www.cronlytic.com/dashboard 的 API Keys 页面生成密钥，用于管理定时 HTTP 任务。",
    },
  },
};
