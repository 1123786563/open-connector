import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "金数据",
  description: "查找和复制表单、整理文件夹，以及查询和更新金数据表单记录。",
  auth: {
    api_key: {
      label: "Access Token",
      placeholder: "YOUR_ACCESS_TOKEN",
      description:
        "在个人中心 → API 创建个人 Access Token，或在系统设置 → 企业 API 创建企业 Token，然后粘贴到这里。个人 Token 可访问自有及共享表单，企业 Token 可访问账户下全部表单。操作说明：https://open.jinshuju.net/api_v1/authentication",
    },
  },
};
