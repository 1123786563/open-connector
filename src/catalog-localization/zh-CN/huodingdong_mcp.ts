import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "货叮咚 ERP MCP",
  description: "跨境电商商品、订单与仓储 ERP",
  auth: {
    api_key: {
      label: "X-Mcp-Key",
      placeholder: "粘贴货叮咚 MCP 访问密钥",
      description:
        "登录 https://www.huodingdong.com/login，在「系统 → 开放平台 → MCP 管理」复制访问密钥。密钥绑定货叮咚账号，并继承其店铺和数据权限。密钥泄露后，请在 MCP 管理中撤销并重新签发。",
    },
  },
};
