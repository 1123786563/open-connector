import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fairing",
  description: "客户问卷与购后反馈分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FAIRING_API_KEY",
      description:
        "Fairing API 密钥，通过 Authorization 请求头发送。请从 Fairing 文档中所述的仪表板集成设置中创建或复制 Fairing API 密钥：https://docs.fairing.co/docs/google-sheets",
    },
  },
};
