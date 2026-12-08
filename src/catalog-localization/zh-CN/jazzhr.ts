import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JazzHR",
  description: "面向招聘团队的招聘流程与应聘者跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_JAZZHR_API_KEY",
      description:
        "JazzHR API 密钥，作为 apikey 查询参数发送。请在 JazzHR 账户的 Settings -> Integrations 下找到：https://app.jazz.co/app/settings/integrations。",
    },
  },
};
