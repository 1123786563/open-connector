import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TriliumNext Notes",
  description: "层级笔记整理、内容与附件管理",
  auth: {
    api_key: {
      label: "ETAPI 令牌",
      placeholder: "ETAPI_TOKEN",
      description:
        "Trilium ETAPI 令牌，作为 Bearer 凭据发送。在 Trilium 实例的“选项 > ETAPI”下创建；请参阅 https://github.com/TriliumNext/Trilium/blob/main/docs/User%20Guide/User%20Guide/Advanced%20Usage/ETAPI%20(REST%20API).md。",
    },
  },
};
