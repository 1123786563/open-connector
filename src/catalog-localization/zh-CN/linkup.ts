import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Linkup",
  description: "带来源回答与结构化提取的网页研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LINKUP_API_KEY",
      description:
        "Linkup API 密钥，用于 Authorization Bearer 标头。创建 Linkup 账户以获取：https://docs.linkup.so/pages/documentation/get-started/quickstart",
    },
  },
};
