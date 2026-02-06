
import { Asset, AssetType, AssetLevel, AssetStatus } from './types';

export const MOCK_ASSETS: Asset[] = [
  {
    assetName: "集团Logo主视觉 v2024",
    assetId: "BA202405010001",
    assetType: AssetType.Image,
    assetCategory: "品牌",
    assetSubCategory: "品牌核心资产",
    assetLevel: AssetLevel.A,
    purposes: ["公司基础介绍", "官网类内容"],
    usageScenarios: ["官网", "投标"],
    applicableRegions: "全球",
    businessLine: "集团品牌部",
    isCustomized: false,
    requirementDesc: "2024年集团标准Logo更新。",
    version: "V1.0",
    effectiveDate: "2024-05-01",
    expiryDate: "2026-05-01",
    producer: "设计中心",
    department: "品牌部",
    attachmentUrl: "logo_v2024.zip",
    isValid: true,
    status: AssetStatus.Approved,
    isExpired: false,
    isDeprecated: false,
    remarks: "官方指定版本。",
    applicant: "张三",
    applyTime: "2024-04-20 10:00:00",
    uploader: "张三",
    uploadTime: "2024-05-01 09:00:00",
    owner: "张三",
    modifier: "李四",
    modifyTime: "2024-05-05 14:30:00",
    downloadCount: 452,
    language: 'zh',
    logs: [
      { id: '1', user: '张三', action: '提交申请', time: '2024-04-20 10:00:00' },
      { id: '2', user: '品牌负责人', action: '审批通过', time: '2024-05-01 09:00:00', comment: '符合治理规范' }
    ]
  },
  {
    assetName: "2024版产品白皮书",
    assetId: "BA202405120042",
    assetType: AssetType.Document,
    assetCategory: "产品",
    assetSubCategory: "产品与解决方案资产",
    assetLevel: AssetLevel.B,
    purposes: ["对外资料提交"],
    usageScenarios: ["销售", "活动"],
    applicableRegions: "亚太区",
    businessLine: "事业部",
    isCustomized: true,
    requirementDesc: "针对亚太市场白皮书。",
    version: "V1.0",
    effectiveDate: "2024-05-12",
    expiryDate: "2025-05-12",
    producer: "李业务",
    department: "市场运营部",
    isValid: false,
    status: AssetStatus.Under_Review,
    isExpired: false,
    isDeprecated: false,
    remarks: "等待审核。",
    applicant: "李业务",
    applyTime: "2024-05-11 16:20:00",
    uploader: "李业务",
    uploadTime: "2024-05-12 10:00:00",
    owner: "李业务",
    modifier: "李业务",
    modifyTime: "2024-05-12 10:00:00",
    downloadCount: 0,
    language: 'zh',
    logs: [
      { id: '1', user: '李业务', action: '提交申请', time: '2024-05-11 16:20:00' }
    ]
  }
];

export const CATEGORIES = ["品牌", "公司", "产品", "活动", "案例"];
export const SUB_CATEGORIES = ["品牌核心资产", "公司介绍母本", "产品与解决方案资产", "市场活动资产", "成功案例资产", "模板与工具", "内部专用"];
export const PURPOSES = ["公司基础介绍", "对外资料提交", "官网类内容", "公司介绍类材料的事实来源"];
export const SCENARIOS = ["投标", "官网", "销售", "活动"];
