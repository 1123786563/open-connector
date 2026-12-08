import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ImgBB",
  description: "在线图片托管与上传链接分享",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "imgbb_api_key",
      description:
        "ImgBB API 密钥，作为上传端点的 key 查询参数发送。可在官方 API 页面获取或查看：https://api.imgbb.com/。",
    },
  },
};
