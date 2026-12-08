import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Seqera",
  description: "科学计算工作流编排与计算管线管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "seqera_access_token",
      description:
        "Seqera API 访问令牌，随 Authorization Bearer 请求头发送。在 Seqera Platform 的用户令牌中创建，如 https://docs.seqera.io/platform-cli/installation 所述。",
    },
  },
};
