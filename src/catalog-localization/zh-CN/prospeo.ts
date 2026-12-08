import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Prospeo",
  description: "商业联系人查找与企业资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROSPEO_API_KEY",
      description:
        "Prospeo API 密钥，与 X-KEY 请求头一起使用。从 Prospeo 应用程序账户设置中创建或复制：https://app.prospeo.io/。",
    },
  },
};
