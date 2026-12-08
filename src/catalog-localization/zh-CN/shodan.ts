import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shodan",
  description: "联网设备搜索与主机信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHODAN_API_KEY",
      description: "Shodan API 密钥，作为 key 查询参数传递。从你的账户页面获取：https://account.shodan.io。",
    },
  },
};
