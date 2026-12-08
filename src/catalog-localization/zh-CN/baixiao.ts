import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "百晓智能",
  description: "学术文献、引用与科研知识搜索",
  auth: {
    api_key: {
      label: "MCP 密钥",
      placeholder: "粘贴您的百晓 MCP 密钥",
      description:
        "作为 Authorization Bearer 令牌发送给百晓 MCP 的密钥。登录后可在 https://chat.know-pa.cn/settings/mcp 生成密钥。",
    },
  },
};
