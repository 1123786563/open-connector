import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "URLhaus",
  description: "用于追踪恶意软件分发的恶意网址情报",
  auth: {
    api_key: {
      label: "Auth-Key",
      placeholder: "URLHAUS_AUTH_KEY",
      description: "在 https://auth.abuse.ch/ 获取 Auth-Key。商业用途可能需要付费订阅，请查阅 https://abuse.ch/faq/。",
    },
  },
};
