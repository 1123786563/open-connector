import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vaquill",
  description: "法律法规与历史法律文本研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "vq_key_...",
      description:
        "在 https://app.vaquill.ai/settings 的 API Keys 创建密钥。连接通过免费余额接口验证，不执行收费检索。",
    },
  },
};
