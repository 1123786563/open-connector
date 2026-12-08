import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PortEden",
  description: "统一邮箱访问与可配置的邮件访问控制",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pe_k1_...",
      description:
        "在 https://my.porteden.com/ 创建 API 密钥并连接邮箱。在 token 中启用邮件访问和所需操作权限。设置说明：https://porteden.com/docs/api/authentication/。",
    },
  },
};
