import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Trent",
  description: "AI 安全分析、漏洞研判与修复建议",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TRENT_API_KEY",
      description:
        "Trent API 密钥，通过 Authorization 标头发送。从 Trent 的 OpenClaw 设置流程获取 OpenClaw 访问权限并创建密钥：https://trent.ai/openclaw/",
    },
  },
};
