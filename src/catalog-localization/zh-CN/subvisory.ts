import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Subvisory",
  description: "按分类与付款方式追踪订阅开支",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "subvisory_api_key",
      description:
        "Subvisory API 密钥随 X-API-Key 标头发送。在 Subvisory 的设置 > API 密钥中生成或复制：https://www.subvisory.com/api/v1/docs。",
    },
  },
};
