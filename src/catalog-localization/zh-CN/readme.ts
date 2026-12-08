import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ReadMe",
  description: "产品文档、API 参考与更新日志托管",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "readme_api_key",
      description:
        "ReadMe API 密钥，随 HTTP Basic 认证发送。可在 ReadMe 仪表盘的 API 密钥页面创建或轮换密钥：https://dash.readme.com/project/api-key",
    },
  },
};
