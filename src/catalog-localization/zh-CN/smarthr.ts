import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SmartHR",
  description: "员工档案、组织结构与人事管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "SmartHR access token",
      description:
        "请 SmartHR 管理员在「共通設定 > 外部システム連携 > アクセストークン」生成令牌。连接校验需要公司信息读取权限，执行操作还需开通对应资源及员工字段权限：https://support.smarthr.jp/ja/help/articles/360026266033/",
    },
  },
};
