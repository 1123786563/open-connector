import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LinkFox AI",
  description: "使用参考素材生成和编辑商品视频。",
  auth: {
    api_key: {
      label: "LinkFox AI API Key",
      placeholder: "LINKFOX_API_KEY",
      description:
        "仅适用于 LinkFox AI 团队版（与“LinkFox 选品”密钥不通用）。前往 https://ai.linkfox.com/usercenter/team/api-guide 获取（也可登录后点击左下角团队名 → API 设置 → 成员 API 凭证创建或复制），连接通过 Authorization 请求头以 Bearer 方式发送。",
    },
  },
};
