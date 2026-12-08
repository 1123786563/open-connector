import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Docmosis",
  description: "将数据合并到可复用模板生成文档",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "DOCMOSIS_ACCESS_KEY",
      description:
        "Docmosis 环境访问密钥，用于认证 Cloud API 请求。可在 Cloud Console 的环境 API 密钥页面创建或复制：https://resources.docmosis.com/content/faq/where-are-my-api-keys-and-base-urls-for-my-environments",
    },
  },
};
