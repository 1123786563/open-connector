import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Autobound",
  description: "面向销售潜客研究的企业与联系人动态",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ab_...",
      description:
        "Autobound Signal API 密钥，通过 x-api-key 请求头发送。可在 Signal API 控制台创建或复制：https://signalapi.autobound.ai。",
    },
  },
};
