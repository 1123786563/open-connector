import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JustCall",
  description: "企业通话、消息与客户联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JUSTCALL_API_KEY",
      description:
        "与 API Secret 配对并通过 Authorization 请求头发送的 JustCall API 密钥。请从 https://app.justcall.io/app/developersApiCredentials 复制这两项凭据。",
    },
  },
};
