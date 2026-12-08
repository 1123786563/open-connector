import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TickTick",
  description: "个人任务清单与项目待办整理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "ticktick_access_token",
      description:
        "粘贴 TickTick OAuth 访问令牌。打开 TickTick Web 应用中的设置面板以获取：https://ticktick.com/webapp/#p/inbox/tasks?modalType=settings。连接器将其存储为 api_key 凭据，并通过 Authorization Bearer 请求头发送。",
    },
  },
};
