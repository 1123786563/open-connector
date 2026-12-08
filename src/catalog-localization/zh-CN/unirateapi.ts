import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "UniRateAPI",
  description: "用于货币换算的当前与历史汇率",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 https://unirateapi.com/register 注册并从账户控制台获取 API 密钥；请求通过 api_key 查询参数传递密钥。",
    },
  },
};
