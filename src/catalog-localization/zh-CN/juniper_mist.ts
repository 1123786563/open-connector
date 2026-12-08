import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Juniper Mist",
  description: "云端企业网络管理与设备监控",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "JUNIPER_MIST_API_TOKEN",
      description:
        "Juniper Mist API 令牌，通过 Authorization: Token 请求头发送。可从 Mist 门户的 API 令牌页面创建：https://api-class.mist.com/rest/createapitoken/",
    },
  },
};
