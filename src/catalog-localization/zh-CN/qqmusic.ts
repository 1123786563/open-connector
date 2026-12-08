import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "QQ 音乐",
  description: "音乐搜索、歌单、排行榜与个人听歌统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "qmk-xxxxxxxx",
      description: "在 https://y.qq.com/n/ryqq_v2/qqmusic_skills 获取关联个人账号的 API 密钥，仅限个人音乐查询和体验。",
    },
  },
};
