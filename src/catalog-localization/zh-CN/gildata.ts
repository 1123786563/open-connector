import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "聚源数据地图",
  description: "金融数据查询与投资条件筛选",
  auth: {
    api_key: {
      label: "JY_API_KEY",
      placeholder: "粘贴你的聚源 JY_API_KEY",
      description:
        "用于访问聚源数据地图 MCP 金融数据服务的 JY_API_KEY。通过官方数据地图产品页面申请访问权限：https://www.gildata.com/products/datamap。",
    },
  },
};
