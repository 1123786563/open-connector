import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pushbullet",
  description: "跨设备分享通知、笔记与链接",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "o.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      description:
        "Pushbullet 访问令牌，随 Access-Token 请求头发送。在 Pushbullet 账户设置中找到：https://www.pushbullet.com/#settings/account。",
    },
  },
};
