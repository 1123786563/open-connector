import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Label Studio",
  description: "数据标注项目与机器学习标注任务",
  auth: {
    api_key: {
      label: "旧版令牌",
      placeholder: "ls_...",
      description:
        "Label Studio 旧版访问令牌，作为 Authorization: Token 发送。从 Label Studio“账户与设置”页面查找或启用访问令牌：https://labelstud.io/guide/access_tokens。",
    },
  },
};
