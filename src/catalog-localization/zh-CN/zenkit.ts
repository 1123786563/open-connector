import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zenkit",
  description: "通过结构化列表与记录组织协作项目",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "xxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      description:
        "Zenkit API 密钥，通过 Zenkit-API-Key 请求头发送。在 Zenkit 个人资料中生成或复制：https://base.zenkit.com/docs/api/overview/authentication。",
    },
  },
};
