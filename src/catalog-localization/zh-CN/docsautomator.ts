import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DocsAutomator",
  description: "基于模板与输入数据的自动文档生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "docsautomator_api_key",
      description:
        "DocsAutomator API 密钥，用于 Authorization Bearer 请求头。在工作区设置 > API 中创建或复制：https://app.docsautomator.co/settings/workspace/api",
    },
  },
};
