import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenCage",
  description: "全球地址地理编码与反向位置查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPENCAGE_API_KEY",
      description:
        "OpenCage API 密钥，作为 key 查询参数发送。在账户仪表板的 Geocoding 选项卡中找到它：https://opencagedata.com/api。",
    },
  },
};
