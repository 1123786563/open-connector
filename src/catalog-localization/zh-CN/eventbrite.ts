import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eventbrite",
  description: "读取组织、活动及 webhook 通知。",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 Eventbrite Account Settings > Developer Links > API Keys 复制 Private token：https://www.eventbrite.com/platform/api-keys。",
    },
  },
};
