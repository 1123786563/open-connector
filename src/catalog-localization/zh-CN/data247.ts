import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Data247",
  description: "电话号码验证、运营商查询与禁呼名单检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATA247_API_KEY",
      description:
        "Data247 v3 API 密钥，通过 key 查询参数发送。Data247 API 手册介绍了 API 密钥的用法：https://www.data247.com/api_user_manual",
    },
  },
};
