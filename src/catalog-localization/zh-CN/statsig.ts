import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Statsig",
  description: "功能开关、动态配置与产品实验",
  auth: {
    api_key: {
      label: "控制台 API 密钥",
      placeholder: "console-xxxxxxxxxxxxxxxx",
      description:
        "Statsig 控制台 API 密钥，通过 STATSIG-API-KEY 请求头发送。在 Statsig 控制台的“项目设置 > 环境与密钥”中创建或查看：https://console.statsig.com/api_keys",
    },
  },
};
