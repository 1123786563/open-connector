import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Supervisely",
  description: "计算机视觉数据管理与数据集整理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SUPERVISELY_API_TOKEN",
      description:
        "Supervisely API 令牌随 x-api-key 标头发送。从账户设置 > API 令牌创建或复制：https://developer.supervisely.com/getting-started/basics-of-authentication。",
    },
  },
};
