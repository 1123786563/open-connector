import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SeaTable",
  description: "支持结构化记录与视图的协作式数据表格",
  auth: {
    api_key: {
      label: "Base API 令牌",
      placeholder: "SeaTable base API 令牌",
      description:
        "用于一个 SeaTable base 的读写 API 令牌。可在 base 菜单的“高级 > API 令牌”下创建：https://seatable.com/help/create-api-tokens/",
    },
  },
};
