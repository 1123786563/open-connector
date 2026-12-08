import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "达人精灵 MCP",
  description: "TikTok 达人研究、视频发现与字幕提取",
  auth: {
    api_key: {
      label: "MCP Key",
      placeholder: "粘贴达人精灵 MCP Key",
      description:
        "按 https://o.kolsprite.com/doc/api.html#mcp-config 的说明联系管理员开通 MCP 并获取 secret-key。MCP Key 与 API Key 独立，不可混用。",
    },
  },
};
