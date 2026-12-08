import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MoonClerk",
  description: "在线付款表单与定期付款管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOONCLERK_API_KEY",
      description:
        "MoonClerk API 密钥，用于 Authorization 请求头，格式为 `Token token=[API Key]`。请在 MoonClerk 设置中生成并查看：https://app.moonclerk.com/settings/api-key。",
    },
  },
};
