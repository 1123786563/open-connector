import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tapfiliate",
  description: "联盟营销、转化追踪与佣金管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TAPFILIATE_API_KEY",
      description:
        "Tapfiliate API 密钥在 X-Api-Key 标头中发送。在 Tapfiliate 账户设置中查找和管理：https://support.tapfiliate.com/en/articles/1441950-your-api-key。",
    },
  },
};
