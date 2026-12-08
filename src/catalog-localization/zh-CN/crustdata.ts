import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crustdata",
  description: "企业搜索、资料补全与商业情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CRUSTDATA_API_KEY",
      description:
        "与 Authorization Bearer 请求头一起使用的 Crustdata API 密钥。请从官方 Crustdata 控制台创建或查看：https://crustdata.com/demo",
    },
  },
};
