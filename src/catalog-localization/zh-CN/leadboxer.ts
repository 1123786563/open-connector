import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LeadBoxer",
  description: "企业识别与基于 IP 的线索补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LEADBOXER_API_KEY",
      description:
        "LeadBoxer API 密钥，通过 x-api-key 请求头发送。登录 https://app.leadboxer.com 并打开 Integrations 设置，然后选择 Data，即可生成或复制密钥。",
    },
  },
};
