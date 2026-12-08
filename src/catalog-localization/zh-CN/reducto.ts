import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Reducto",
  description: "面向 AI 工作流的文档解析与结构化提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "REDUCTO_API_KEY",
      description:
        "Reducto API 密钥，随 Authorization Bearer 请求头发送。在 Reducto Studio 中创建或管理密钥：https://studio.reducto.ai/。",
    },
  },
};
