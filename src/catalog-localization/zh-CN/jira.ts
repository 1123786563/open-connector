import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jira",
  description: "项目问题跟踪与团队工作协同",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "实例 URL",
          placeholder: "https://jira.example.com",
          description:
            "Jira Data Center 或 Server 实例的根 URL。支持部署上下文路径。连接器仅接受可公开访问的 HTTP 或 HTTPS IPv4 目标。",
        },
        personalAccessToken: {
          label: "个人访问令牌",
          placeholder: "JIRA_PAT",
          description:
            "Jira Data Center 或 Server 个人访问令牌。可从您的 Jira 个人资料安全设置创建：https://confluence.atlassian.com/enterprise/using-personal-access-tokens-1026032365.html。",
        },
      },
    },
  },
};
