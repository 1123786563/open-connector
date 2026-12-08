import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Morse",
  description: "浏览 AI 模型并生成文本",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "在 https://console.trymorse.ai/keys 创建密钥并连接。 生成请求使用 Morse 账户余额；连接验证只读取密钥信息，不运行推理。",
    },
  },
};
