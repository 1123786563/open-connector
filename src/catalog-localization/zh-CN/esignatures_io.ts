import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "eSignatures.com",
  description: "合同模板与电子签名请求流程",
  auth: {
    api_key: {
      label: "Secret Token",
      placeholder: "YOUR_SECRET_TOKEN",
      description:
        "用作 HTTP Basic Auth 用户名（密码为空）的 eSignatures.com Secret Token。登录您的 eSignatures.com 账户后，在 API 页面查找：https://esignatures.com/docs/api。",
    },
  },
};
