import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Altoviz",
  description: "企业开票、费用追踪与会计管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "altoviz_api_key",
      description:
        "Altoviz API 密钥，通过 x-api-key 请求头发送。在 Altoviz 设置的 API access 下创建或重新生成：https://app.altoviz.com/go/settings/apis。",
    },
  },
};
