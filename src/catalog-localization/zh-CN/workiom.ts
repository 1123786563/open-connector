import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Workiom",
  description: "基于结构化列表与记录配置业务应用",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WORKIOM_API_KEY",
      description:
        "Workiom API 密钥，通过 X-Api-Key 请求头发送。可在 Workiom 账户设置中获取：https://help.workiom.com/article/workiom-api-guide",
    },
  },
};
