import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "北大法宝·法律智能检索",
  description: "覆盖法律法规与司法案例的中国法律研究",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "粘贴你的 PKULaw 访问令牌",
      description:
        "用于 PKULaw MCP Bearer 认证的访问令牌。登录后，在 https://mcp.pkulaw.com/console/apps 创建令牌并启用所需的 MCP 服务。",
    },
  },
};
