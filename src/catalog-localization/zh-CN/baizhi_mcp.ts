import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "百智云 Agent Toolkit",
  description: "面向智能体的网页搜索、抓取与内容提取",
  auth: {
    api_key: {
      label: "百智云 API 密钥",
      placeholder: "粘贴百智云 API 密钥",
      description:
        "在 https://agent-toolkit.app.baizhi.cloud/ 创建限定权限的密钥，粘贴时不带 Bearer 前缀。托管服务独立于开源集成文件；网页工具调用可能消耗服务额度。",
    },
  },
};
