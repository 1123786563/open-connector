import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Demio",
  description: "网络研讨会、参会报名与场次报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEMIO_API_KEY",
      description:
        "Demio API 密钥，随 Api-Key 头发送。账户所有者可从 设置 > API 复制：https://help.demio.com/en/articles/3527489-zapier-setup。",
    },
  },
};
