import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cubox",
  description: "支持标签、文件夹与备注的个人链接收藏",
  auth: {
    custom_credential: {
      fields: {
        apiUrl: {
          label: "API URL",
          placeholder: "https://cubox.pro/c/api/save/...",
          description:
            "The personal API URL copied from Cubox under Preferences > Extensions and Automation > API Extension. Keep this URL secret: https://help.cubox.pro/save/89d3/.",
        },
      },
    },
  },
};
