import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VectorShift",
  description: "基于结构化输入构建与执行 AI 流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_VECTORSHIFT_API_KEY",
      description:
        "VectorShift API 密钥，用于 Authorization Bearer 请求头。可在 VectorShift 应用的“个人资料 > API 密钥”中生成：https://docs.vectorshift.ai/api-reference/overview",
    },
  },
};
