import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ticketmaster",
  description: "现场活动搜索与场馆及演出对象信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TICKETMASTER_API_KEY",
      description:
        "Ticketmaster 开发者 API 密钥，用作 Discovery 和 Partner API 的 apikey 查询参数，以及 Season Ticketing 的 apikey 请求头。在 Ticketmaster 开发者门户注册以获取 Consumer Key，即您的 API 密钥：https://developer.ticketmaster.com/products-and-docs/tutorials/events-search/search_events_with_discovery_api.html。",
    },
  },
};
