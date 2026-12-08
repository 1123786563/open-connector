import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "More Trees",
  description: "植树项目与环保礼赠服务",
  auth: {
    api_key: {
      label: "公共 API 密钥",
      placeholder: "MORE_TREES_PUBLIC_API_KEY",
      description:
        "More Trees 公共 API 密钥，通过 X-API-KEY 头发送，用于账户和种植请求。在“设置 > 账户设置 > API 密钥”下查找：https://platform.moretrees.eco/settings/?tab=account-settings。",
    },
  },
};
