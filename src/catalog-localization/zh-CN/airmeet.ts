import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Airmeet",
  description: "线上与混合活动的举办和管理",
  auth: {
    api_key: {
      label: "Secret Key",
      placeholder: "X-AIRMEET-SECRET-KEY",
      description:
        "与 Access Key 配对的 Airmeet Secret Key。请在 Airmeet 社区控制台的 Integrations > API Access Key 中生成这两个值：https://www.airmeet.com/",
    },
  },
};
