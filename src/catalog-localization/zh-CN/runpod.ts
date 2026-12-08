import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Runpod",
  description: "云端 GPU 基础设施与容器计算管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RUNPOD_API_KEY",
      description:
        "Runpod API 密钥，用于 Authorization Bearer 请求头。在 Runpod 控制台设置 > API 密钥中创建：https://docs.runpod.io/get-started/api-keys。",
    },
  },
};
