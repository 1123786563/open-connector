import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keygen",
  description: "软件许可、功能授权与设备激活",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "keygen_api_token",
      description:
        "Keygen API 令牌，通过 Authorization Bearer 请求头发送。从 Keygen 控制台或令牌 API 生成环境或产品令牌：https://keygen.sh/docs/api/authentication/",
    },
  },
};
