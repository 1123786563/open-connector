import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tuskr",
  description: "软件测试用例、运行与结果管理",
  auth: {
    api_key: {
      label: "永久访问令牌",
      placeholder: "tuskr_access_token",
      description:
        "Tuskr 永久访问令牌，通过 Authorization: Bearer <token> 标头发送。在 Tuskr 中从顶部菜单 > 个人资料图标 > API 创建：https://tuskr.app/kb/latest/api",
    },
  },
};
