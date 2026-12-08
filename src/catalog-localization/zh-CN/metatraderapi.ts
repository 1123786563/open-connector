import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MetaTraderAPI",
  description: "交易账户连接与市场持仓数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "METATRADERAPI_API_KEY",
      description:
        "MetaTraderAPI API 密钥，以 Bearer Token 发送。先在 https://metatraderapi.cloud/accounts/signup/ 注册，然后前往 MetaTraderAPI 控制台的 API Keys 页面生成并复制密钥。",
    },
  },
};
