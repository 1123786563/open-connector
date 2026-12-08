import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PredictLeads",
  description: "企业招聘、融资、新闻与技术使用情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PREDICTLEADS_API_KEY",
      description:
        "PredictLeads API 密钥，通过 X-Api-Key 请求头发送。可从订阅页面复制：https://predictleads.com/subscriptions",
    },
  },
};
