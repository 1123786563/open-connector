import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Microsoft 文本翻译",
  description: "文本翻译、语言识别与文字转写",
  auth: {
    api_key: {
      label: "翻译器密钥",
      placeholder: "AZURE_TRANSLATOR_KEY",
      description:
        "Azure Translator 资源密钥，在 Ocp-Apim-Subscription-Key 头中发送。创建 Translator 资源，然后从其“密钥和端点”页面复制密钥：https://learn.microsoft.com/en-us/azure/ai-services/translator/text-translation/quickstart/rest-api。",
    },
  },
};
