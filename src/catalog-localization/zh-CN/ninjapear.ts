import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NinjaPear",
  description: "企业情报、竞争对手研究与产品发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NINJAPEAR_API_KEY",
      description:
        "NinjaPear API 密钥，用于 Authorization Bearer 请求头。从 NinjaPear 仪表盘的 API 部分获取：https://nubela.co/dashboard",
    },
  },
};
