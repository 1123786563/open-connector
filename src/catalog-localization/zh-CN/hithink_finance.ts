import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "同花顺金融数据",
  description: "证券行情、公司财报与基金信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "输入您的同花顺金融数据 API 密钥",
      description: "访问同花顺金融数据。可在 https://fuyao.aicubes.cn/admin/ 创建或查看 API 密钥。",
    },
  },
};
