import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Linear",
  description: "通过 Linear API 管理问题、项目与评论；官方 MCP 工具请使用 Linear MCP。",
  auth: {
    api_key: {
      label: "个人 API 密钥",
      description:
        "Linear 个人 API 密钥，作为原始 Authorization 请求头值发送。从“设置 > 账户 > 安全与访问”创建或撤销，或参阅 https://linear.app/docs/security-and-access。",
    },
  },
};
