import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ThreatFox",
  description: "恶意软件威胁情报与失陷指标查询",
  auth: {
    api_key: {
      label: "Auth-Key",
      placeholder: "THREATFOX_AUTH_KEY",
      description: "在 https://auth.abuse.ch/ 获取 Auth-Key。商业用途可能需要付费订阅，请查阅 https://abuse.ch/faq/。",
    },
  },
};
