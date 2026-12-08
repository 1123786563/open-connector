import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amazing Marvin",
  description: "可自定义的任务管理与每日工作规划",
  auth: {
    api_key: {
      label: "API Token",
      description:
        "从 https://app.amazingmarvin.com/pre?api（Features > API 设置）获取 API_TOKEN，不要使用 FULL_ACCESS_TOKEN。请求通过 X-API-Token 发送凭据。",
    },
  },
};
