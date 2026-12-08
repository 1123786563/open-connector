import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Scrapingdog",
  description: "搜索引擎数据提取与网页抓取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCRAPINGDOG_API_KEY",
      description:
        "Scrapingdog API 密钥，随 api_key 查询参数传递。从官方会员区域获取：https://api.scrapingdog.com/login。",
    },
  },
};
