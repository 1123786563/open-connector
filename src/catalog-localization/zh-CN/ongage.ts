import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ongage",
  description: "邮件活动受众与订阅列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ONGAGE_API_KEY",
      description:
        "Ongage API 密钥，随 x-api-key 请求头发送。在 Ongage 的 API 密钥选项卡中创建；参见官方说明 https://ongage.atlassian.net/wiki/spaces/HELP/pages/70418454/API+FAQ。",
    },
  },
};
