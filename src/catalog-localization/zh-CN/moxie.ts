import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Moxie",
  description: "自由职业客户关系、项目与销售管道",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOXIE_API_KEY",
      description:
        "Moxie Custom API 密钥，随 X-API-KEY 请求头发送。在 Pro 或 Teams 计划上，启用 Custom API 并在“应用和集成”下复制密钥：https://help.withmoxie.com/en/articles/16189299-use-custom-api-and-event-webhooks。",
    },
  },
};
