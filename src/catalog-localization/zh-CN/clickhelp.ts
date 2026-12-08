import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClickHelp",
  description: "技术文档编写、发布与主题搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLICKHELP_API_KEY",
      description:
        "ClickHelp API 密钥，用作 HTTP Basic 密码。贡献者用户可以从“我的个人资料”生成它；请参阅 https://docs.clickhelp.com/articles/clickhelp-user-manual/get-api-key/。",
    },
  },
};
