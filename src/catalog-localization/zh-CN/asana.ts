import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Asana",
  description: "团队项目规划、任务跟踪与工作协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "asana_pat",
      description:
        "Asana 个人访问令牌，用于 Authorization Bearer 请求头。从 Asana 开发者控制台获取：https://app.asana.com/0/my-apps。",
    },
  },
};
