import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TemplateFox",
  description: "模板化 PDF 与图片生成及文档处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEMPLATEFOX_API_KEY",
      description:
        "TemplateFox API 密钥，随 x-api-key 请求头发送。在 TemplateFox 控制台的 API 密钥部分创建或复制，参见 https://app.templatefox.com/dashboard 和 https://templatefox.com/docs/api-reference。",
    },
  },
};
