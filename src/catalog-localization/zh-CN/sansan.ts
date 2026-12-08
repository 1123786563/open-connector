import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sansan",
  description: "名片数字化与商务联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SANSAN_API_KEY",
      description:
        "用于访问密钥所有者有权查看的 Sansan 记录。拥有 API 连接权限的用户可在「用户名 > 设置 > API Key」生成；管理员也可在「管理员设置 > 外部服务连接 > API」生成。官方说明：https://jp-help.sansan.com/hc/ja/articles/206511517。",
    },
  },
};
