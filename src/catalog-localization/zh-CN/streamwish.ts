import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StreamWish",
  description: "视频托管、在线播放与媒体库管理",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "登录 https://streamwish.com/login.html 获取账户 API 密钥。密钥通过 key 查询参数发送；接口文档见 https://streamwish.com/api.html。",
    },
  },
};
