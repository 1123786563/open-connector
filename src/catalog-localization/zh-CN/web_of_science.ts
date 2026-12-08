import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Web of Science",
  description: "通过引文索引发现学术文献与期刊",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEB_OF_SCIENCE_API_KEY",
      description:
        "Web of Science API 密钥，通过 X-ApiKey 请求头发送。在官方 Clarivate 开发者门户注册应用并订阅 Starter API：https://developer.clarivate.com/apis/wos-starter",
    },
  },
};
