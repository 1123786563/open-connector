import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ghost",
  description: "文章、页面与电子简报的在线发布",
  auth: {
    api_key: {
      label: "内容 API 密钥",
      placeholder: "ghost_content_api_key",
      description:
        "Ghost 内容 API 密钥，作为 key 查询参数使用。在 Ghost 管理后台的设置 > 高级 > 集成中创建或查看：https://ghost.org/docs/content-api/。",
    },
  },
};
