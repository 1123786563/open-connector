import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sendblue",
  description: "企业消息通信、联系人资料与会话管理",
  auth: {
    api_key: {
      label: "API 密钥 ID",
      description:
        "在 Sendblue 控制台的 Settings > API Settings 获取 API 密钥 ID：https://support.sendblue.com/articles/5028862923-how-to-access-sendblue-s-api-settings",
    },
  },
};
