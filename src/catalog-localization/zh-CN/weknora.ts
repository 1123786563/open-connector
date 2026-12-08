import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WeKnora",
  description: "管理知识库、检索文档并进行知识问答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "在 WeKnora 工作区的发布与集成 > API 集成中创建密钥。部署与设置说明见 https://github.com/Tencent/WeKnora。",
    },
  },
};
