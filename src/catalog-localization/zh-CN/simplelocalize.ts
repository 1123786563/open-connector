import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SimpleLocalize",
  description: "软件翻译、本地化键与语言管理",
  auth: {
    api_key: {
      label: "项目 API 密钥",
      placeholder: "YOUR_PROJECT_API_KEY",
      description:
        "SimpleLocalize 项目 API 密钥，随 X-SimpleLocalize-Token 请求头发送。请从“设置 > 凭据 > API 密钥”中复制：https://simplelocalize.io/docs/api/get-started/",
    },
  },
};
