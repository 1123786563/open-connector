import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WordPress",
  description: "网站内容管理与博客发布流程",
  auth: {
    api_key: {
      label: "应用密码",
      placeholder: "xxxx xxxx xxxx xxxx xxxx xxxx",
      description:
        "用作 Basic Auth 密码的 WordPress 应用密码。可在 WordPress 后台的“用户 > 个人资料 > 应用密码”中创建：https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/#basic-authentication-with-application-passwords",
    },
  },
};
