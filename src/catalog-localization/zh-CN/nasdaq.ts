import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nasdaq Data Link",
  description: "金融数据集与历史市场数据获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Nasdaq Data Link API 密钥",
      description:
        "Nasdaq Data Link API 密钥，随 api_key 查询参数或 X-Api-Token 请求头发送。可在账户设置中找到：https://help.data.nasdaq.com/article/937-where-can-i-find-my-api-key",
    },
  },
};
