import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PandaDoc",
  description: "商务文档流程与电子签名管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pandadoc_api_key",
      description:
        "PandaDoc API 密钥，用于 Authorization: API-Key <token> 请求头。可在开发中心 > 配置中生成沙盒或生产密钥：https://support.pandadoc.com/en/articles/9714958-pandadoc-api",
    },
  },
};
