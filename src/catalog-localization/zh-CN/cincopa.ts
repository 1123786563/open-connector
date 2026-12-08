import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cincopa",
  description: "媒体展示库、数字素材与内容整理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CINCOPA_API_TOKEN",
      description:
        "Cincopa API 令牌，作为 api_token 查询参数发送。可在您的 Cincopa 账户的 API 密钥设置中创建或管理：https://www.cincopa.com/help/how-to-get-an-api-key/",
    },
  },
};
