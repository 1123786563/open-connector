import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SheetDB",
  description: "通过 REST API 访问电子表格数据",
  auth: {
    api_key: {
      label: "Bearer 令牌",
      placeholder: "SHEETDB_ACCESS_TOKEN",
      description:
        "用于单个电子表格 API 的 SheetDB bearer 令牌。在该 API 的设置选项卡中查找：https://sheetdb.io/app/apis",
    },
  },
};
