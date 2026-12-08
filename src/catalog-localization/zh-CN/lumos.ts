import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lumos",
  description: "应用访问申请与软件身份治理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LUMOS_API_TOKEN",
      description:
        "Lumos API 令牌，作为 Bearer 令牌发送。在 Lumos API 设置中创建和管理 API 密钥，详见：https://developers.lumos.com/docs/rest-api",
    },
  },
};
