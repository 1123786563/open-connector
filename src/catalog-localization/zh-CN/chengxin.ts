import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "同程程心",
  description: "根据自然语言偏好搜索旅行资源与规划行程",
  auth: {
    api_key: {
      label: "程心激活码",
      placeholder: "CHENGXIN_API_KEY",
      description:
        "同程程心激活码会作为 Bearer API key 使用。请打开同程旅行 App 或微信小程序，搜索“程心激活码”，并按页面指引获取。",
    },
  },
};
