import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Just One API",
  description: "跨平台电商与社交内容数据查询",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "YOUR_API_TOKEN",
      description:
        "在 https://dashboard.justoneapi.com/en 注册并获取 API token。连接时仅检查格式，首次调用接口时确认有效性。",
    },
  },
};
