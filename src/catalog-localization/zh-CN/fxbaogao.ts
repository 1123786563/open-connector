import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "发现报告",
  description: "研究报告搜索、摘要与 PDF 原文获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "开通高级 VIP 后，在 https://www.fxbaogao.com/user/userInfo 获取 API 密钥。连接仅检查密钥非空，实际权限在运行 action 时验证。",
    },
  },
};
