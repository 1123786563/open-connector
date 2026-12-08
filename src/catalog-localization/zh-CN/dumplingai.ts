import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DumplingAI",
  description: "统一发现与执行 AI 和自动化能力",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_DUMPLINGAI_API_KEY",
      description:
        "DumplingAI API 密钥，作为 Bearer 令牌发送。可在 https://app.dumplingai.com/settings/api-keys 创建或复制密钥。",
    },
  },
};
