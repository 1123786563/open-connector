import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crisp",
  description: "客户支持对话与共享在线聊天收件箱",
  auth: {
    api_key: {
      label: "令牌密钥",
      placeholder: "CRISP_TOKEN_KEY",
      description:
        "用作 Basic Auth 密码的 Crisp 令牌密钥。对于网站令牌，请在 Crisp 控制台 > 设置 > 工作区设置 > 高级配置 > API 令牌中生成密钥：https://app.crisp.chat/",
    },
  },
};
