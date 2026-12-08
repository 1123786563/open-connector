import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vultr",
  description: "云计算基础设施、存储与网络管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VULTR_API_KEY",
      description:
        "Vultr API 密钥，作为 Bearer 令牌发送。可在“账户 > API”下创建，并允许连接器运行时 IP：https://my.vultr.com/settings/#settingsapi",
    },
  },
};
