import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nozbe",
  description: "团队项目、共享任务与工作讨论",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "NOZBE_API_TOKEN",
      description:
        "Nozbe API 令牌，随 Authorization 请求头发送。在 Nozbe 的“设置 > API 令牌”下生成一个：https://nozbe.help/advancedfeatures/api/",
    },
  },
};
