import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vincario",
  description: "车辆识别码解析与车辆历史信息查询",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API 密钥",
          placeholder: "VINCARIO_API_KEY",
          description:
            "Vincario API 密钥，会包含在签名后的请求路径中。请在 https://vincario.com/vin-decoder/#request-free-trial-api-key 申请 API 访问权限。",
        },
        secretKey: {
          label: "Secret Key",
          placeholder: "VINCARIO_SECRET_KEY",
          description:
            "Vincario Secret Key，仅在本地用于计算请求校验和，不会发送给上游。请在 https://vincario.com/vin-decoder/#request-free-trial-api-key 申请凭证对。",
        },
      },
    },
  },
};
