import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "云表",
  description: "业务表单、可配置应用与结构化记录",
  auth: {
    custom_credential: {
      fields: {
        instanceUrl: {
          label: "服务器地址",
          placeholder: "https://free.iyunbiao.cn",
          description: "云表服务器的公网 HTTP 或 HTTPS 地址，不含应用空间路径。可从云表登录网址中复制服务器地址。",
        },
        spaceId: {
          label: "应用空间号",
          placeholder: "1538136",
          description: "云表登录网址中的应用空间号。例如 https://free.iyunbiao.cn/1538136/ 对应 1538136。",
        },
        appName: {
          label: "应用名称",
          description:
            "在“我的系统 > 系统管理 > 系统服务 > 第三方应用授权”中新建授权并复制 appName。官方说明：https://docs.iyunbiao.com/openAPI/1",
        },
        appKey: {
          label: "应用密钥",
          description: "从同一第三方应用授权中复制 appKey。官方说明：https://docs.iyunbiao.com/openAPI/1",
        },
        account: {
          label: "账号",
          description: "有权访问此应用空间及所需模板的云表账号。",
        },
        password: {
          label: "密码",
          description:
            "云表账号密码。仅当该账号已绑定为第三方应用授权的默认账号时可省略。官方说明：https://openapi-docs.iyunbiao.com/openapi%E7%99%BB%E5%85%A5%E8%AF%B7%E6%B1%82-434446800e0.md",
        },
      },
    },
  },
};
