import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Documenso",
  description: "文档电子签名、签署信封与模板管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "api_xxxxxxxxxxxxxxxx",
      description:
        "Documenso API 令牌，通过 Authorization 请求头发送。可在“设置 > API 令牌”中创建或管理：https://docs.documenso.com/docs/users/settings/api-tokens。",
    },
  },
};
