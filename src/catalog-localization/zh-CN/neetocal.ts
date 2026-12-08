import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NeetoCal",
  description: "预约排期、预约链接与可用时段管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEETOCAL_API_KEY",
      description:
        "NeetoCal 工作区 API 密钥，通过 X-Api-Key 头发送。在管理面板 > API 密钥中创建：https://help.neetocal.com/articles/api-keys。",
    },
  },
};
