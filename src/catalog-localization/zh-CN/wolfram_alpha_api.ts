import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wolfram|Alpha",
  description: "计算知识查询与事实答案计算",
  auth: {
    api_key: {
      label: "AppID",
      placeholder: "您的 Wolfram|Alpha AppID",
      description:
        "Wolfram|Alpha AppID，通过 appid 查询参数发送。在 Wolfram|Alpha 开发者门户的“我的应用”页面创建：https://developer.wolframalpha.com/portal/myapps",
    },
  },
};
