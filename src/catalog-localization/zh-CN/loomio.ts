import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Loomio",
  description: "团队协作决策与结构化投票",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LOOMIO_API_KEY",
      description:
        "Loomio 每用户 API 密钥，作为 api_key 查询参数发送。登录后，打开官方 API 示例页面查看您的密钥：https://www.loomio.com/help/api2。对于专用集成用户，Loomio 还在此处记录了“这是一个机器人账户”的个人资料设置：https://help.loomio.com/en/user_manual/users/user_profile/index.html",
    },
  },
};
