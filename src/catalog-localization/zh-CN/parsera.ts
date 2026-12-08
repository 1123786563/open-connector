import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Parsera",
  description: "结构化网页提取与内容清洗解析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARSERA_API_KEY",
      description:
        "Parsera API 密钥，随 X-API-KEY 请求头发送。登录后从 Parsera 账户创建或复制：https://parsera.org/app。",
    },
  },
};
