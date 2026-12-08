import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Linguapop",
  description: "语言水平测试与学员测评邀请",
  auth: {
    api_key: {
      label: "集成 API 密钥",
      placeholder: "LINGUAPOP_INTEGRATION_API_KEY",
      description:
        "Linguapop 集成 API 密钥，在 sendInvitation 请求体中发送。组织管理员可以在 Linguapop 集成中添加集成并查看或刷新 API 密钥：https://docs.linguapop.eu/integrations/。",
    },
  },
};
