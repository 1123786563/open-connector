import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Unthread",
  description: "跨聊天与邮件的客户及员工支持",
  auth: {
    api_key: {
      label: "服务账户 API 密钥",
      placeholder: "YOUR_UNTHREAD_API_KEY",
      description:
        "Unthread 服务账户密钥，通过 X-Api-Key 请求头发送。在“设置 > 服务账户”下创建，或在“工作区设置 > 服务账户”下创建租户级密钥：https://docs.unthread.io/docs/api-docs/api-reference#create-a-service-account-to-generate-an-api-key",
    },
  },
};
