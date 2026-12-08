import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "缘份居",
  description: "中国传统黄历与节气信息查询",
  auth: {
    api_key: {
      label: "开发密钥",
      placeholder: "YUANFENJU_API_KEY",
      description:
        "缘份居开发密钥。在 https://portal.yuanfenju.com/ 注册或登录后，从商户后台复制「开发密钥」。调用使用该账号的套餐和额度；塔罗解读需要付费会员。",
    },
  },
};
