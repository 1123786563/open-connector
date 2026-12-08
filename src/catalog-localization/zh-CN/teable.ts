import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Teable",
  description: "用于结构化业务信息的协作式数据库表格",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "TEABLE_PERSONAL_ACCESS_TOKEN",
      description:
        "Teable 个人访问令牌作为 Bearer 令牌发送。在 https://app.teable.cn/setting/personal-access-token 创建并选择其作用域和可访问的空间或数据库。",
    },
  },
};
