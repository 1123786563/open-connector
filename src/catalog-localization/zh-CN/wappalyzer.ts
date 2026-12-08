import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wappalyzer",
  description: "网站技术识别与域名情报查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WAPPALYZER_API_KEY",
      description:
        "Wappalyzer API 密钥，通过 x-api-key 请求头发送。从 Wappalyzer API 仪表板创建或复制 API 密钥：https://www.wappalyzer.com/app/api-key/",
    },
  },
};
