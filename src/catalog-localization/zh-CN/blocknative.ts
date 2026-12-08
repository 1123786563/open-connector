import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Blocknative",
  description: "区块链 Gas 价格估算与网络费用数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BLOCKNATIVE_API_KEY",
      description:
        "Blocknative API 密钥，随 Authorization 请求头发送。请从 Blocknative 官方 API 密钥页面申请或管理：https://www.blocknative.com/request-api-key",
    },
  },
};
