import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SurveyMonkey",
  description: "在线问卷、回答收集与结果分析",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "SurveyMonkey 访问令牌",
      description:
        "用作 Bearer 令牌的 SurveyMonkey 访问令牌。创建应用并从“我的应用”复制其令牌：https://developer.surveymonkey.com/apps/。",
    },
  },
};
