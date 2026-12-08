import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Concord",
  description: "合同生命周期与协议资料管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_CONCORD_API_KEY",
      description:
        "在 X-API-KEY 标头中发送的 Concord API 密钥。从付费 Concord 账户生成；参见 https://help.concord.app/hc/en-us/articles/360055115911-getting-started-with-the-concord-api。",
    },
  },
};
