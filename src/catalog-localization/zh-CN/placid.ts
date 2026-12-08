import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Placid",
  description: "通过动态内容图层按模板生成图片",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "placid_xxx",
      description:
        "用于 Authorization Bearer 头的 Placid 项目 API 令牌。登录后打开项目，从 API 令牌中复制：https://placid.app/app/projects",
    },
  },
};
