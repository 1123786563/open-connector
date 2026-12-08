import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Parallel",
  description: "网页搜索、来源提取与结构化研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARALLEL_API_KEY",
      description:
        "Parallel API 密钥，随 x-api-key 请求头发送。在 Parallel 平台创建或查看 API 密钥：https://platform.parallel.ai",
    },
  },
};
