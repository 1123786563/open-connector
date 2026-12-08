import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Embase",
  description: "生物医学文献检索与研究记录索引",
  auth: {
    api_key: {
      label: "Elsevier API 密钥",
      placeholder: "ELSEVIER_API_KEY",
      description:
        "在 X-ELS-APIKey 请求头中发送的 Elsevier API 密钥。在 https://dev.elsevier.com/apikey/manage 创建或管理密钥，然后通过 https://dev.elsevier.com/support.html 申请受访问控制的 Embase API 访问权限",
    },
  },
};
