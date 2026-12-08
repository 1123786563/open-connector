import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Getform",
  description: "表单提交收集与结构化答复管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fi_your_secret_api_key",
      description:
        "随 X-API-KEY 头发送的 Forminit 保护模式 API 密钥。请在 Forminit 仪表板的“账户 > API 令牌”中创建：https://forminit.com/docs/list-submissions-api/。",
    },
  },
};
