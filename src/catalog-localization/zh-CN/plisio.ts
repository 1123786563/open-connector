import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plisio",
  description: "面向商家的加密货币收款与托管账单",
  auth: {
    api_key: {
      label: "Secret Key",
      placeholder: "SECRET_KEY",
      description:
        "Plisio 密钥，作为 api_key 查询参数传递。在 https://plisio.net/account/api 的 API 设置中生成或查看。",
    },
  },
};
