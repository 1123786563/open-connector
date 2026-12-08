import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lusha",
  description: "商务联系人发现与企业档案补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lusha_api_key",
      description:
        "Lusha API 密钥，随 api_key 请求头发送。在 Lusha 仪表板 API 页面生成和管理：https://dashboard.lusha.com/enrich/api。",
    },
  },
};
