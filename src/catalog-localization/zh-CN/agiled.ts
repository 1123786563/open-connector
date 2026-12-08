import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Agiled",
  description: "整合客户关系、项目与任务的业务管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "AGILED_API_TOKEN",
      description:
        "Agiled API 令牌，作为 api_token 查询参数发送。在您的 Agiled 账户的设置 > API 设置中创建或查看：https://my.agiled.app/developers。",
    },
  },
};
