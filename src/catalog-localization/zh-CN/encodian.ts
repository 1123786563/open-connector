import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Encodian",
  description: "PDF 文本提取、页面处理与文档保护",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "encodian_api_key",
      description:
        "随 X-ApiKey 请求头发送的 Encodian API 密钥。从 Encodian API 密钥门户生成或管理密钥：https://www.encodian.com/apikey/。",
    },
  },
};
