import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Swarm",
  description: "职业人脉情报与个人及企业搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "THE_SWARM_API_KEY",
      description:
        "The Swarm API 密钥，通过 x-api-key 请求头发送。可在团队设置 API 页面生成：https://app.theswarm.com/team-settings/api",
    },
  },
};
