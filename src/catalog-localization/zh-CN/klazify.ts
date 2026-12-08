import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Klazify",
  description: "网站分类、公司档案与技术信息补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KLAZIFY_API_KEY",
      description:
        "Klazify API 密钥，与 Authorization: Bearer 请求头一起使用。开始免费试用后，可从 Klazify 控制台创建或复制：https://www.klazify.com/register",
    },
  },
};
