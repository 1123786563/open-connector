import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quickbase",
  description: "通过结构化数据与工作流构建无代码业务应用",
  auth: {
    api_key: {
      label: "用户令牌",
      placeholder: "QB_USER_TOKEN",
      description:
        "Quickbase 用户令牌，作为 QB-USER-TOKEN 授权发送。从 Quickbase“我的偏好”中创建或复制用户令牌：https://help.quickbase.com/docs/create-and-use-user-tokens。",
    },
  },
};
