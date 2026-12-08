import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Countdown API",
  description: "结构化 eBay 商品刊登与市场搜索数据",
  auth: {
    api_key: {
      label: "Countdown API 密钥",
      placeholder: "COUNTDOWN_API_KEY",
      description:
        "Countdown API 密钥，作为 api_key 查询参数发送。请从 Countdown API 注册页面获取：https://app.countdownapi.com/signup",
    },
  },
};
