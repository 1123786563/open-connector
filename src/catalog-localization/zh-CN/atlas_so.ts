import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Atlas.so",
  description: "客户资料、账户记录与会话背景管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "atlas_api_key",
      description:
        "Atlas.so API 密钥，以 Authorization Bearer token 形式发送。在 Atlas 的应用配置 > API 中找到：https://app.getatlas.io/configuration/external-api。",
    },
  },
};
