import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "美团",
  description: "交通、酒店与景点等旅行信息服务",
  auth: {
    api_key: {
      label: "个人开发者令牌",
      placeholder: "MEITUAN_TOKEN",
      description:
        "美团个人开发者令牌，用于查询美团旅行。在 https://developer.meituan.com/zh/v2/dev/token 完成个人开发者认证并创建令牌。由于美团不提供轻量级验证端点，首次旅行查询运行时才会验证令牌。",
    },
  },
};
