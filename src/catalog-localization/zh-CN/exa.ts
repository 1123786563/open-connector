import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Exa",
  description: "面向 AI 的网页搜索与内容提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EXA_API_KEY",
      description:
        "Exa API 密钥，通过 x-api-key 请求头发送。可从 Exa 控制台获取，详见 https://docs.exa.ai/reference/openai-responses-api-with-exa。",
    },
  },
};
