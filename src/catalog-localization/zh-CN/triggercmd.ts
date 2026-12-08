import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TRIGGERcmd",
  description: "在已连接电脑上远程执行预设命令",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TRIGGERCMD_TOKEN",
      description:
        "TRIGGERcmd 令牌，使用 Bearer 认证发送。登录后从官方说明页面复制：https://www.triggercmd.com/user/computer/create",
    },
  },
};
