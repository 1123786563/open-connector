import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MxToolbox",
  description: "域名诊断、网络查询与服务监控",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "00000000-0000-0000-0000-000000000000",
      description:
        "MxToolbox API 密钥 UUID，在 Authorization 请求头中发送。在您的账户中的“设置 > API”下找到它：https://knowledgebase.mxtoolbox.com/home/about-api",
    },
  },
};
