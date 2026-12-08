import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Y.GY",
  description: "网址缩短、跳转与链接配置",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "y_gy_api_key",
      description:
        "Y.GY API 密钥，随 api-key 请求头发送。在控制台 > 我的账户 > API 密钥中创建，详见 https://app.y.gy/docs/api-docs/authenticate。",
    },
  },
};
