import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SpecStream",
  description: "搜索网页并读取来源内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SPECSTREAM_API_KEY",
      description: "在 https://specstream.ai/workspace/keys 工作区创建 API 密钥。",
    },
  },
};
