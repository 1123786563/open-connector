import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ParseHub",
  description: "可视化网页抓取与结构化数据采集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PARSEHUB_API_KEY",
      description:
        "ParseHub API 密钥，作为 api_key 查询参数发送。在 ParseHub 账户的 API 设置中找到：https://www.parsehub.com/docs/ref/api/v2/。",
    },
  },
};
