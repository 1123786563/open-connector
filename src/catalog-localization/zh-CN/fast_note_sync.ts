import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fast Note Sync",
  description: "Markdown 笔记同步、搜索与附件管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "FNS_API_TOKEN",
      description:
        "FNS API 令牌，作为 Authorization Bearer token 发送。请从 FNS WebGUI 的 API 配置选项中复制：https://github.com/haierkeys/fast-note-sync-service#-mcp-model-context-protocol-support。",
    },
  },
};
