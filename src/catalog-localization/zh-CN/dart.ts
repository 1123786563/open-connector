import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dart",
  description: "工作区任务管理与项目进度跟踪",
  auth: {
    api_key: {
      label: "授权令牌",
      placeholder: "dsa_...",
      description:
        "Dart 授权令牌，作为 Bearer 令牌发送。可从 Dart 设置 > 账户 复制：https://app.dartai.com/?settings=account。",
    },
  },
};
