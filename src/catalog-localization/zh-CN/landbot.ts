import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Landbot",
  description: "面向客户互动与线索收集的对话机器人",
  auth: {
    api_key: {
      label: "Agent 令牌",
      placeholder: "landbot_agent_token",
      description:
        "用于 Platform API 的 Landbot 代理令牌，作为 Authorization: Token <token> 发送。在 Landbot 仪表板的“设置 > 账户”中找到：https://app.landbot.io/gui/settings/account。",
    },
  },
};
