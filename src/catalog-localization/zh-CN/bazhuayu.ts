import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "八爪鱼",
  description: "可配置云端任务的网页数据采集",
  auth: {
    custom_credential: {
      fields: {
        username: {
          label: "八爪鱼账号",
          placeholder: "用户名、邮箱或手机号",
          description:
            "用于获取 API 访问令牌的八爪鱼用户名、邮箱或手机号。官方凭证流程见 https://openapi.bazhuayu.com/zh-CN/。",
        },
        password: {
          label: "八爪鱼密码",
          placeholder: "您的八爪鱼账号密码",
          description:
            "所连接八爪鱼账号的密码。八爪鱼需要一次密码以签发可续期的 API 访问令牌：https://openapi.bazhuayu.com/zh-CN/。",
        },
      },
    },
  },
};
