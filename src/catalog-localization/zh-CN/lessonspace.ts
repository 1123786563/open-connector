import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lessonspace",
  description: "在线教学空间、课堂会话与回放",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LESSONSPACE_API_KEY",
      description:
        "Lessonspace API 密钥，随 Authorization: Organisation <API_KEY> 请求头发送。可在 Lessonspace 仪表板的设置 > 开发者中生成：https://helpdesk.thelessonspace.com/article/86-does-lessonspace-have-an-api",
    },
  },
};
