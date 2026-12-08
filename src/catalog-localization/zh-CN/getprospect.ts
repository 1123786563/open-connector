import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GetProspect",
  description: "商务联系人查找与邮箱验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "getprospect_api_key",
      description:
        "随 apiKey 头发送的 GetProspect API 密钥。请在 GetProspect API 设置中生成或查看：https://getprospect.readme.io/reference/introduction",
    },
  },
};
