import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ZeroBounce",
  description: "邮箱验证与发件可投递性分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZEROBOUNCE_API_KEY",
      description:
        "ZeroBounce API 密钥，通过 api_key 查询参数发送。在 https://www.zerobounce.net/api/ 创建账户，并在账户设置中管理密钥。",
    },
  },
};
