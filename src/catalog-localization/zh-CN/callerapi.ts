import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CallerAPI",
  description: "电话号码信誉检查与关联信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CALLERAPI_API_KEY",
      description: "CallerAPI 密钥，通过 x-auth 请求头发送。请从 CallerAPI 仪表板获取：https://callerapi.com/dashboard",
    },
  },
};
