import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ExpoFP",
  description: "展会规划与参展商资料管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "EXPOFP_API_TOKEN",
      description:
        "ExpoFP API 令牌，作为每个 JSON 请求体中的 token 字段发送。可从您的 ExpoFP 个人资料页面获取：https://expofp.com。",
    },
  },
};
