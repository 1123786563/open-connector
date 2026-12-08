import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fellow",
  description: "会议笔记、待办事项与团队跟进管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FELLOW_API_KEY",
      description:
        "Fellow Developer API 密钥，随 X-API-KEY 请求头发送。管理员启用 API 后，请在用户设置 > Developer API 中生成：https://help.fellow.app/en/articles/11817206-api。",
    },
  },
};
