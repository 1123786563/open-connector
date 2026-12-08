import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Certifier",
  description: "数字证书与徽章设计、签发和发送",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "cert_...",
      description:
        "Certifier 访问令牌，用于 Authorization Bearer 请求头。可按照此处描述从 Certifier Dashboard 创建和管理：https://developers.certifier.io/reference/authentication",
    },
  },
};
