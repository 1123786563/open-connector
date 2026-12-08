import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "timeBuzzer",
  description: "按活动与项目分类记录工作时间",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_TIMEBUZZER_API_KEY",
      description:
        "timeBuzzer API 密钥，放在 Authorization 请求头中发送。从 timeBuzzer 账户设置中创建或复制：https://my.timebuzzer.com/settings/api。",
    },
  },
};
