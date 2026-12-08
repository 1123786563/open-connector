import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Databox",
  description: "业务指标仪表盘与数据集导入管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATABOX_API_KEY",
      description:
        "Databox API 密钥，随 x-api-key 请求头发送。管理员可从个人资料页面创建：https://account.databox.com/profile",
    },
  },
};
