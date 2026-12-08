import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Truvera",
  description: "去中心化身份文档与可验证凭证基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "truvera_api_key",
      description:
        "用于 Authorization Bearer 头的 Truvera API 密钥。从 Truvera 工作区创建或复制，然后匹配密钥创建时的服务器：https://truvera.io/ 和 https://docs.truvera.io/truvera-api/getting-started。",
    },
  },
};
