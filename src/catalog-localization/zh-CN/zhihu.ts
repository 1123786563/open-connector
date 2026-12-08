import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "知乎",
  description: "知识讨论、搜索与基于文档的研究",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "zhihu_access_secret",
      description:
        "知乎开放平台 Access Secret，用于 Authorization: Bearer 请求头。在知乎开放平台个人资料页面查看：https://developer.zhihu.com/profile。",
    },
  },
};
