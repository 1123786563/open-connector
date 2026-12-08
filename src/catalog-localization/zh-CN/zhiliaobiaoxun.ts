import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "知了标讯",
  description: "招投标公告检索与采购项目进程追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "zlbx_...",
      description:
        "登录 https://ai.zhiliaobiaoxun.com/，在个人中心获取 API 密钥。数据查询消耗服务方积分，余额查询免费。",
    },
  },
};
