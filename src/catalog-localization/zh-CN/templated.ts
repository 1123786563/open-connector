import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Templated",
  description: "通过可编辑图层与模板生成视觉内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "templated_api_key",
      description:
        "Templated API 密钥，用于 Authorization Bearer 请求头。可在 API 密钥选项卡中找到：https://app.templated.io/api-key",
    },
  },
};
