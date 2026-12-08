import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Typebot",
  description: "通过可配置对话流程构建可视化聊天机器人",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "Typebot API 令牌",
      description:
        "作为 Bearer 凭据发送的 Typebot API 令牌。在“设置与成员 > 我的账户 > API 令牌”下创建：https://app.typebot.io/typebots。",
    },
  },
};
