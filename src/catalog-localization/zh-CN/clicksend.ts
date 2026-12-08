import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClickSend",
  description: "企业短信发送、定时投递与联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLICKSEND_API_KEY",
      description:
        "ClickSend API 密钥，用作 Basic Auth 密码。在 ClickSend 仪表板的“凭据”下查找或创建它：https://dashboard.clicksend.com/#/account/subaccount。",
    },
  },
};
