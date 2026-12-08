import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Parseur",
  description: "文档解析与自动化结构数据提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARSEUR_API_KEY",
      description:
        "Parseur API 密钥，随 Authorization 请求头发送。在 https://app.parseur.com/account/api-keys 创建或查看密钥。",
    },
  },
};
