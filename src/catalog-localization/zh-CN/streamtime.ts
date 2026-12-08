import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Streamtime",
  description: "创意项目规划、工作任务与客户联系人管理",
  auth: {
    api_key: {
      label: "Bearer 令牌",
      placeholder: "streamtime_bearer_token",
      description:
        "Streamtime Bearer 令牌与 Authorization 标头一起使用。按照官方公共 API 指南，在 Streamtime 应用的公司设置中请求：https://help.streamtime.net/en/articles/12854233-using-the-streamtime-public-api。",
    },
  },
};
