import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OptimoRoute",
  description: "配送路线规划与现场服务订单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPTIMOROUTE_API_KEY",
      description:
        "OptimoRoute API 密钥，通过 key 查询参数传递。在管理 > 设置 > WS API 中启用 Web Service API 并复制生成的密钥，详见：https://optimoroute.com/api/",
    },
  },
};
