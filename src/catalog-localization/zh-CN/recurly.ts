import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recurly",
  description: "企业订阅生命周期管理与周期性计费",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "RECUR1Y_PRIVATE_API_KEY",
      description:
        "Recurly 私有 API 密钥，用作 HTTP Basic Auth 用户名，密码为空。在 Recurly API 凭据页面创建或查看密钥：https://app.recurly.com/go/developer/api_keys。",
    },
  },
};
