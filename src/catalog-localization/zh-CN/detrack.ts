import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Detrack",
  description: "配送、取件任务与调度记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "detrack_api_key",
      description:
        "Detrack API 密钥，随 X-API-KEY 头发送。可在 集成 > API 密钥 下生成或查看：https://help.detrack.com/en/articles/6553302-how-to-generate-your-api-key。",
    },
  },
};
