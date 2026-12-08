import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Textmagic",
  description: "企业短信通信与联系人资料管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEXTMAGIC_API_KEY",
      description:
        "Textmagic v2 API 密钥，用作 Basic Auth 密码。在 Textmagic API 设置中创建或查看密钥：https://app.textmagic.com/settings/api。",
    },
  },
};
