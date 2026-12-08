import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WPS MCP",
  description: "云端办公文档搜索、读取与创建",
  auth: {
    api_key: {
      label: "Token",
      placeholder: "粘贴 Token",
      description:
        "登录 https://www.kdocs.cn/latest，打开右上角菜单，选择「金山文档 Skill」，在新弹窗中选择「仅复制 token」，然后粘贴到此处，不带 Bearer 前缀。",
    },
  },
};
