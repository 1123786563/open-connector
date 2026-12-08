import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Loops",
  description: "邮件营销自动化与订阅者事件流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "d2d561f5ff80136f69b4b5a31b9fb3c9",
      description:
        "Loops API 密钥，与 Authorization Bearer 请求头一起使用。在“设置 -> API”中生成或管理密钥：https://app.loops.so/settings?page=api。",
    },
  },
};
