import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Codegen",
  description: "AI 编程智能体与仓库任务执行记录",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CODEGEN_API_TOKEN",
      description:
        "Codegen API 令牌，作为 Bearer 令牌发送。可在 Codegen 开发者设置页面生成：https://codegen.com/token。",
    },
  },
};
