import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "魔镜洞察",
  description: "电商品类、品牌与商品市场情报",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "MOOJING_API_KEY",
      description:
        "通过 MOOJING-APIKEY 请求头发送的魔镜 API Key。请在魔镜官方服务门户申请或管理 API 权限：https://service.moojing.com/",
    },
  },
};
