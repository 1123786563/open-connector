import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Doppler",
  description: "跨环境的应用密钥与配置管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "dp.pt....",
      description:
        "Doppler API 令牌，用于 Authorization Bearer 头。对于自动化，请按 https://docs.doppler.com/docs/service-tokens 中的文档从 Doppler 的 Access 标签创建服务令牌。",
    },
  },
};
