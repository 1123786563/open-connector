import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "网易企业邮箱",
  description: "企业邮件通信与邮箱整理",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱地址",
          placeholder: "user@example.com",
          description: "用于连接的完整网易企业邮箱地址，可使用企业自定义域名。",
        },
        authorizationCode: {
          label: "客户端授权密码",
          placeholder: "客户端授权密码",
          description:
            "为第三方邮件客户端生成的客户端授权密码：https://mail.qiye.163.com/static/commonweb/authcode.html?p=qiye-authcode。这不是网易企业邮箱网页登录密码。",
        },
      },
    },
  },
};
