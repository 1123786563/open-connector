import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JobNimbus",
  description: "承包商客户关系与工程项目管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "jobnimbus_api_key",
      description:
        "JobNimbus API 密钥，用于 Authorization: Bearer 请求头。可在 JobNimbus 的设置 > API 密钥中创建，详见官方授权文档：https://developer.jobnimbus.com/docs/authorization",
    },
  },
};
