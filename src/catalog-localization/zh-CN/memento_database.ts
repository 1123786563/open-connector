import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Memento Database",
  description: "自定义数据库、结构化资料库与记录管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "MEMENTO_CLOUD_TOKEN",
      description:
        "在桌面应用的 Account > Access Tokens 中创建 Memento Cloud 令牌。令牌通过 token 查询参数发送。官方说明：https://mementodatabase.com/changelog.html",
    },
  },
};
