import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "豆包 Seedream",
  description: "用于图像生成与编辑的 AI 模型",
  auth: {
    api_key: {
      label: "Ark API Key",
      placeholder: "火山方舟 API Key",
      description: "用于通过火山方舟调用豆包 Seedream；可在火山方舟控制台的 API Key 管理页面获取。",
    },
  },
};
