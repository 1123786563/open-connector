import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RenderForm",
  description: "模板化图片与 PDF 生成及网页截图",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RENDERFORM_API_KEY",
      description:
        "RenderForm API 密钥，用于 X-API-KEY 请求头。请在 RenderForm 的“API 密钥”标签页中创建或复制：https://renderform.io/console/account/api-keys",
    },
  },
};
