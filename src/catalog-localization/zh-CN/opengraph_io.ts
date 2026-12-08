import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenGraph.io",
  description: "网页元数据提取、HTML 获取与截图",
  auth: {
    api_key: {
      label: "应用 ID",
      placeholder: "your-opengraph-app-id",
      description:
        "OpenGraph.io 应用 ID，作为 app_id 查询参数发送。可从 OpenGraph.io 仪表盘获取，详见：https://www.opengraph.io/docs/concepts/auth",
    },
  },
};
