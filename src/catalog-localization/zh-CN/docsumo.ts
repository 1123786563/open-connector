import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Docsumo",
  description: "业务文档处理与结构化数据提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOCSUMO_API_KEY",
      description:
        "Docsumo API 密钥，随 apikey 请求头发送。从 Docsumo API 设置中复制：https://app.docsumo.com/settings/webhook-api/",
    },
  },
};
