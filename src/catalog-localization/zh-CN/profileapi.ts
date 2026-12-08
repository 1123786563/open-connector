import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "profileAPI",
  description: "通过邮箱或电话号码查找个人资料",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROFILEAPI_API_KEY",
      description:
        "作为 Authorization: ApiKey <key> 发送的 profileAPI 密钥。通过官方 FAQ 中描述的“开始构建”表单申请密钥：https://documentation.profileapi.com/faq/",
    },
  },
};
