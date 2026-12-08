import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sendspark",
  description: "用于潜在客户触达的个性化销售视频",
  auth: {
    api_key: {
      label: "工作区 API 密钥",
      placeholder: "SENDSPARK_WORKSPACE_API_KEY",
      description:
        "Sendspark 工作区 API 密钥，随 x-api-key 请求头发送。在 Sendspark API 凭据选项卡中创建或查看：https://sendspark.com/settings/api-credentials。",
    },
  },
};
