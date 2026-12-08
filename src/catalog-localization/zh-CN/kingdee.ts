import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "金蝶",
  description: "企业资源规划与业务单据流程管理",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "企业应用地址",
          placeholder: "https://erp.example.com/k3cloud/",
          description:
            "金蝶星空企业版的公网 HTTPS 应用根地址，保留实际部署路径。请向管理员索取企业实例地址，不要填写文档站。当前不支持内网地址。",
        },
        dataCenterId: {
          label: "账套／数据中心 ID",
          description:
            "账套 ID，按字符串保存，不是组织 ID。请在金蝶星空企业版的「系统管理 → 第三方系统登录授权」查看。官方说明：https://open.kingdee.com/K3Cloud/Open/ApiCenterReportDetail.aspx",
        },
        username: {
          label: "集成用户",
          description:
            "第三方应用授权的集成用户名称。请在金蝶星空企业版的「系统管理 → 第三方系统登录授权」查看。官方说明：https://open.kingdee.com/K3Cloud/Open/ApiCenterReportDetail.aspx",
        },
        applicationId: {
          label: "应用 ID",
          description:
            "金蝶第三方应用 ID，不是 Connector 的 appId。请在金蝶星空企业版的「系统管理 → 第三方系统登录授权」查看。官方说明：https://open.kingdee.com/K3Cloud/Open/ApiCenterReportDetail.aspx",
        },
        applicationSecret: {
          label: "应用密钥",
          description:
            "用于 LoginByAppSecret 登录的第三方应用密钥。请在金蝶星空企业版的「系统管理 → 第三方系统登录授权」查看。官方说明：https://open.kingdee.com/K3Cloud/Open/ApiCenterReportDetail.aspx",
        },
        localeId: {
          label: "语系 ID",
          placeholder: "2052",
          description:
            "账套语系 ID，默认 2052（简体中文）。请向管理员确认。请在金蝶星空企业版的「系统管理 → 第三方系统登录授权」查看。官方说明：https://open.kingdee.com/K3Cloud/Open/ApiCenterReportDetail.aspx",
        },
      },
    },
  },
};
