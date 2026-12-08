import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GenderAPI.io",
  description: "根据姓名与用户名统计估计性别",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GENDERAPI_IO_API_KEY",
      description:
        "GenderAPI.io API 密钥，通过 key 查询参数传递。请在 GenderAPI.io 应用中注册账号并管理密钥：https://app.genderapi.io/user/register",
    },
  },
};
