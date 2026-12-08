import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Everhour",
  description: "项目工时跟踪与任务计时管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "abcd-efgh-1234567-7890ab-cdefgh12",
      description:
        "Everhour API 密钥，用于 X-Api-Key 请求头。可在 Everhour 个人资料页面底部找到：https://app.everhour.com/#/account/profile。",
    },
  },
};
