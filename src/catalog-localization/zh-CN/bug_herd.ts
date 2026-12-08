import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BugHerd",
  description: "网站反馈、缺陷报告与项目任务跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "your_bugherd_api_key",
      description:
        "BugHerd API 密钥，用作 Basic Auth 用户名，密码为 x。在 BugHerd 账户的“设置 > 常规”中找到：https://www.bugherd.com/settings/general",
    },
  },
};
