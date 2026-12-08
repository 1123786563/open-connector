import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KickoffLabs",
  description: "推荐营销、线索获取与受众增长",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KICKOFFLABS_API_KEY",
      description:
        "在 KickoffLabs 的 Dashboard > Setup > All Settings > API Access 中获取 API 密钥。操作说明：https://support.kickofflabs.com/developer/leads-api/",
    },
  },
};
