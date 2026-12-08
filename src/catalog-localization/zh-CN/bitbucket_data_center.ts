import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bitbucket Data Center",
  description: "审阅自建 Bitbucket 代码与拉取请求，发布构建结果并接收仓库事件",
  auth: {
    api_key: {
      label: "HTTP 访问 token",
      placeholder: "BITBUCKET_HTTP_ACCESS_TOKEN",
      description:
        "在 Bitbucket 个人、项目或仓库设置中创建 HTTP token，参考 https://confluence.atlassian.com/bitbucketserver/http-access-tokens-939515499.html。不能使用 token 合并时，需用户名和密码连接。",
    },
  },
};
