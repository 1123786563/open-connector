import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HasData",
  description: "网页抓取与结构化搜索结果提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HASDATA_API_KEY",
      description:
        "随 x-api-key 头发送的 HasData API 密钥。登录 https://app.hasdata.com/sign-in，打开账户设置，并复制你的 API 密钥。",
    },
  },
};
