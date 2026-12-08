import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "npm",
  description: "JavaScript 软件包注册与依赖发现",
  auth: {
    api_key: {
      label: "细粒度访问令牌",
      placeholder: "npm_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      description:
        "对于公共操作可选，对于 get_current_user 或私有包访问必需。按照 npm 官方指南创建粒度访问令牌：https://docs.npmjs.com/creating-and-viewing-access-tokens/。",
    },
  },
};
