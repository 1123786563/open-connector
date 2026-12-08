import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Honeybadger",
  description: "应用错误监控与运行事件报告",
  auth: {
    api_key: {
      label: "项目 API 密钥",
      placeholder: "hb_project_xxx",
      description:
        "Reporting API 使用的 Honeybadger 项目 API 密钥。可在项目 API 密钥设置中查找或轮换：https://docs.honeybadger.io/guides/projects/。",
    },
  },
};
