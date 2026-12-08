import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "微信读书",
  description: "数字阅读、书架、笔记与阅读统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "wrk-xxxxxxxx",
      description:
        "在 https://weread.qq.com/r/weread-skills 获取绑定微信读书账号的 API 密钥。通过 Bearer 鉴权访问个人阅读数据。",
    },
  },
};
