import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stannp",
  description: "直邮营销活动、收件人与地址管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "STANNP_API_KEY",
      description:
        "Stannp API 密钥用作 Basic Auth 用户名，密码为空。在 Stannp 账户设置页面底部找到：https://www.stannp.com/us/direct-mail-api/guide。",
    },
  },
};
