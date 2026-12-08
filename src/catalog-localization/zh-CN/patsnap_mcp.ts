import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "智慧芽 MCP",
  description: "专利检索与知识产权研究",
  auth: {
    api_key: {
      label: "MCP 密钥",
      placeholder: "粘贴智慧芽 MCP 密钥",
      description:
        "用于连接智慧芽核心专利数据库、专利态势分析和外观侵权检索的 MCP/API 密钥，通过 Bearer 请求头发送。账号至少能访问其中一项服务即可连接。创建密钥的说明：https://open.patsnap.com/devportal/guides/mcp-quickstart。",
    },
  },
};
