import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zipcodebase",
  description: "邮编地点查询与地理距离计算",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZIPCODEBASE_API_KEY",
      description:
        "Zipcodebase API 密钥，通过 apikey 请求头发送。可从 Zipcodebase 开发者门户获取：https://app.zipcodebase.com/register",
    },
  },
};
