import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BidSketch",
  description: "包含工作范围与报价的商业提案制作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BIDSKETCH_API_TOKEN",
      description:
        "BidSketch API 令牌，用于 Authorization 请求头。管理员可在您的工作区 /account/api_tokens 页面创建和查看，如官方 API 帮助文章所述：https://help.bidsketch.com/article/76-using-the-bidsketch-api",
    },
  },
};
