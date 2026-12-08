import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "保标",
  description: "用保标查询招投标公告、拟建项目和企业信息。",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "BAOBIAO_API_KEY",
      description:
        "Request a Baobiao API key from sales through https://console.woyaobid.com/gateway-admin/share/api-doc. Endpoint access and quotas depend on your account.",
    },
  },
};
