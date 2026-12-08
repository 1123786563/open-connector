import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AppVeyor",
  description: "软件持续集成与构建产物管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "APPVEYOR_TOKEN",
      description:
        "AppVeyor API 令牌，用于 Authorization Bearer 头。在 AppVeyor API 令牌页面创建或查找：https://ci.appveyor.com/api-keys。",
    },
  },
};
