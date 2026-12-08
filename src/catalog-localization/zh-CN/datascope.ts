import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DataScope",
  description: "现场工作表单、反馈收集与地点记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATASCOPE_API_KEY",
      description:
        "DataScope API 密钥，通过 Authorization 请求头发送。可在 DataScope API 设置指南中找到：https://help.mydatascope.com/en/articles/9628405-datascope-api",
    },
  },
};
