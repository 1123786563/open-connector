import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Datagma",
  description: "联系人补全、工作邮箱查找与任职变化检测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATAGMA_API_KEY",
      description:
        "Datagma API 密钥，作为 apiId 查询参数发送。可在 Datagma API 仪表板获取或查看：https://app.datagma.com/user-api",
    },
  },
};
