import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "企查查",
  description: "企业股东与对外投资等工商信息查询",
  auth: {
    custom_credential: {
      fields: {
        appKey: {
          label: "AppKey",
          placeholder: "粘贴您的企查查 AppKey",
          description:
            "企查查应用 AppKey，添加到每个 API 请求中。登录企查查开放平台，从账户安全页面复制：https://openapi.qcc.com/",
        },
        secretKey: {
          label: "SecretKey",
          placeholder: "粘贴您的企查查 SecretKey",
          description:
            "企查查应用 SecretKey，用于签名每个请求。登录企查查开放平台，在账户安全页面查看：https://openapi.qcc.com/",
        },
      },
    },
  },
};
