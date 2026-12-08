import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ProjectManager",
  description: "面向协作团队的项目规划与任务追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROJECTMANAGER_API_KEY",
      description:
        "ProjectManager API 密钥，用于 Authorization Bearer 头。管理员可在 ProjectManager 应用中的 Integrations > API Keys 创建密钥：https://developer.projectmanager.com/getting-started/authentication",
    },
  },
};
