import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "滴滴出行",
  description: "车型预估、打车下单、订单跟踪与地图服务",
  auth: {
    api_key: {
      label: "MCP Key",
      placeholder: "粘贴滴滴 MCP Key",
      description:
        "使用已注册的滴滴个人账号登录 https://mcp.didichuxing.com/ 并激活 MCP Key。新手机号须先在滴滴出行 App 或小程序注册。Action 使用生产环境，可创建真实打车订单。",
    },
  },
};
