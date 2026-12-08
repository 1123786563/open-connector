import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Agenty",
  description: "网页抓取、数据提取与采集任务管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "agenty_api_key",
      description:
        "Agenty API 密钥，用于 X-Agenty-ApiKey 头。从 Agenty API 密钥文档中管理：https://agenty.com/docs/api-keys/88。",
    },
  },
};
