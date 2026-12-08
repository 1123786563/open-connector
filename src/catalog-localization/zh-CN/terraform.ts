import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Terraform",
  description: "基础设施即代码、共享工作区与执行管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TERRAFORM_API_TOKEN",
      description:
        "HCP Terraform API 令牌，用于 Authorization Bearer 请求头。在 HCP Terraform 令牌设置中创建或查看用户、团队或组织 API 令牌：https://developer.hashicorp.com/terraform/cloud-docs/users-teams-organizations/api-tokens。",
    },
  },
};
