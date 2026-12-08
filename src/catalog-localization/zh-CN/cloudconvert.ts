import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CloudConvert",
  description: "文档、图片、音频等文件格式转换",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cloudconvert_api_key",
      description:
        "通过 Authorization Bearer 头发送的 CloudConvert API 密钥。请在 https://cloudconvert.com/dashboard/api/v2/keys 创建和管理。",
    },
  },
};
