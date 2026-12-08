import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "语雀",
  description: "搜索和维护语雀文档、知识库及目录",
  auth: {
    api_key: {
      label: "访问 Token",
      placeholder: "YUQUE_ACCESS_TOKEN",
      description:
        "在 https://www.yuque.com/settings/tokens 创建个人访问 Token 并粘贴到此处。官方说明将个人 Token 列为超级会员权益；访问范围取决于账户实际权限。",
    },
  },
};
