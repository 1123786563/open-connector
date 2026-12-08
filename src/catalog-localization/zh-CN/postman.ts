import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Postman",
  description: "API 开发、请求集合管理与自动化测试",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PMAK-...",
      description:
        "Postman API 密钥，与 X-API-Key 请求头一起使用。从“设置”->“账户设置”->“API 密钥”生成，或参阅 https://learning.postman.com/docs/developer/postman-api/authentication/。",
    },
  },
};
