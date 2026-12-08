import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "G2",
  description: "查询产品、评论与购买意向，管理 Activate、产品映射及研究看板。",
  auth: {
    api_key: {
      label: "G2 API Token",
      description:
        "在 https://my.g2.com/developers 的 Access Tokens 创建个人或组织 Token，按所需操作启用端点权限。Token 一年后到期。数据受 G2 订阅限制，Activate 解锁会消耗积分；连接通过分类查询验证。",
    },
  },
};
