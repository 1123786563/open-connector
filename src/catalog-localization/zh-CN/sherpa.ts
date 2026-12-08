import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sherpa",
  description: "根据行程查询入境与旅行证件要求",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHERPA_API_KEY",
      description:
        "Sherpa Requirements API 密钥随 x-api-key 标头发送。在 https://www.joinsherpa.com/contact-business 向 Sherpa 请求 API 访问权限。",
    },
  },
};
