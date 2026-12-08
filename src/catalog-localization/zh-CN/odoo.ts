import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Odoo",
  description: "集成业务应用与企业资源规划",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "实例 URL",
          placeholder: "https://mycompany.odoo.com",
          description: "Odoo 实例的公网 HTTPS URL，不含 /jsonrpc。",
        },
        database: {
          label: "数据库",
          placeholder: "mycompany",
          description: "Odoo 数据库名称，而非显示名称。",
        },
        username: {
          label: "用户名",
          placeholder: "user@example.com",
          description: "Odoo 用户的登录名或邮箱；请求将受该用户权限约束。",
        },
        password: {
          label: "密码或 API 密钥",
          placeholder: "ODOO_PASSWORD_OR_API_KEY",
          description:
            "Odoo 密码，或在“偏好设置 > 账户安全”中创建的 API 密钥。外部 API 需要支持 API 的套餐：https://www.odoo.com/documentation/19.0/developer/reference/external_rpc_api.html",
        },
      },
    },
  },
};
