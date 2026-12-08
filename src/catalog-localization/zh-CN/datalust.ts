import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Datalust Seq",
  description: "基于 Seq 的结构化应用日志与事件查询",
  auth: {
    api_key: {
      label: "Seq API 密钥",
      placeholder: "SEQ_API_KEY",
      description:
        "Seq API 密钥，随 X-Seq-ApiKey 请求头发送。可在 Seq 实例的“数据 > 摄取”中创建或复制密钥：https://docs.datalust.co/docs/api-keys",
    },
  },
};
