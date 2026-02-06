
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutGrid, Files, ClipboardCheck, History, Settings, Search, Plus, Bell, 
  ChevronDown, Filter, Download, Eye, MoreVertical, Layers, Globe, PenTool, 
  Calendar, Send, ShieldCheck, CheckCircle2, XCircle, RotateCcw, ArrowRightLeft,
  FileText, Info, HardDrive, UserCircle, Languages, AlertTriangle, Clock,
  MapPin, Briefcase, Paperclip, MessageSquare, X, Cloud, CloudUpload
} from 'lucide-react';
import { Asset, AssetStatus, AssetLevel, AssetType, AuditLog } from './types';
import { MOCK_ASSETS, CATEGORIES, SUB_CATEGORIES, PURPOSES, SCENARIOS } from './constants';
import StatusBadge from './components/StatusBadge';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie 
} from 'recharts';

// --- 模拟日志记录函数 ---
const createLog = (user: string, action: string, comment?: string): AuditLog => ({
  id: Math.random().toString(36).substr(2, 9),
  user,
  action,
  time: new Date().toLocaleString(),
  comment
});

// --- 组件: 制作申请/详情视图 (全面支持 31 个字段 + 必填校验) ---
const RequestDetailView: React.FC<{ 
  initialAsset?: Asset, 
  mode: 'create' | 'view' | 'edit',
  onBack: () => void 
}> = ({ initialAsset, mode, onBack }) => {
  const isReadOnly = mode === 'view';
  const [formData, setFormData] = useState<Partial<Asset>>(initialAsset || {
    status: AssetStatus.Draft,
    version: 'V1.0',
    purposes: [],
    usageScenarios: [],
    language: 'zh',
    isCustomized: false,
    logs: [createLog('系统', '创建申请单')]
  });

  const handleAction = (action: string) => {
    alert(`执行操作: ${action}。系统已记录日志。`);
    onBack();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* 页眉 */}
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h4 className="text-xl font-bold text-slate-900">
              {mode === 'create' ? '发起品牌资产制作申请' : mode === 'edit' ? '编辑资产详情' : '资产全要素详情'}
            </h4>
            <p className="text-sm text-slate-500 mt-1 italic">
              * Requirement: 所有公司对外表达必须经过 Brand Gate 审批。
            </p>
          </div>
          <div className="flex items-center gap-3">
            {initialAsset && <StatusBadge type="status" status={initialAsset.status} />}
            <button onClick={onBack} className="text-sm font-bold text-slate-400 hover:text-slate-600 px-3 py-1">返回列表</button>
          </div>
        </div>

        <form className="p-8 space-y-10" onSubmit={(e) => e.preventDefault()}>
          {/* 第一部分：基础定义与多语言 */}
          <section className="space-y-6">
            <h5 className="flex items-center gap-2 text-sm font-bold text-indigo-600 uppercase tracking-wider">
              <HardDrive className="w-4 h-4" /> 1. 基础定义与版本管理
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">1. 资产名称 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} defaultValue={formData.assetName} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 outline-none disabled:bg-slate-50" placeholder="请输入资产名称" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">2. 资产编码 (系统自生成)</label>
                <input disabled value={formData.assetId || 'BA-202505-XXXX'} className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-400 font-mono text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">语言版本 <span className="text-rose-500">*</span></label>
                <select disabled={isReadOnly} defaultValue={formData.language || 'zh'} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-white">
                  <option value="zh">中文版本 (Chinese)</option>
                  <option value="en">英文版本 (English)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">3. 资产类型 <span className="text-rose-500">*</span></label>
                <select required disabled={isReadOnly} defaultValue={formData.assetType} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-white">
                  {Object.values(AssetType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">4. 资产分类 <span className="text-rose-500">*</span></label>
                <select required disabled={isReadOnly} defaultValue={formData.assetCategory} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-white">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">5. 资产小类 <span className="text-rose-500">*</span></label>
                <select required disabled={isReadOnly} defaultValue={formData.assetSubCategory} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-white">
                  {SUB_CATEGORIES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">13. 版本号</label>
                <input disabled={isReadOnly} defaultValue={formData.version || 'V1.0'} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none disabled:bg-slate-50" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase text-rose-600">6. 资产级别 (Brand Gate 等级) <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  {Object.values(AssetLevel).map(level => (
                    <label key={level} className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer transition-colors ${formData.assetLevel === level ? 'bg-indigo-50 border-indigo-200' : 'border-slate-200'} ${isReadOnly ? 'cursor-default' : ''}`}>
                      <input disabled={isReadOnly} type="radio" name="level" defaultChecked={formData.assetLevel === level} className="text-indigo-600" />
                      <span className="text-[9px] font-black text-slate-700 uppercase leading-tight">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 第二部分：区域、业务线与定制需求 */}
          <section className="space-y-6">
            <h5 className="flex items-center gap-2 text-sm font-bold text-indigo-600 uppercase tracking-wider">
              <MapPin className="w-4 h-4" /> 2. 适用区域、业务线与定制需求
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">9. 适用区域与国家 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} defaultValue={formData.applicableRegions} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" placeholder="例如：全球、亚太区、中国区" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">10. 关联业务线或产品线 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} defaultValue={formData.businessLine} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" placeholder="例如：智能终端、云计算" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">11. 是否为定制或活动专用 <span className="text-rose-500">*</span></label>
                <div className="flex gap-4 pt-2">
                  <label className="flex items-center gap-2 text-sm font-medium"><input disabled={isReadOnly} type="radio" name="isCustom" defaultChecked={formData.isCustomized} /> 是 (Yes)</label>
                  <label className="flex items-center gap-2 text-sm font-medium"><input disabled={isReadOnly} type="radio" name="isCustom" defaultChecked={!formData.isCustomized} /> 否 (No)</label>
                </div>
              </div>
              <div className="md:col-span-3 space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">12. 需求详情描述 <span className="text-rose-500">*</span></label>
                <textarea required disabled={isReadOnly} defaultValue={formData.requirementDesc} rows={3} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none resize-none" placeholder="请详细描述品牌资产的制作背景、关键视觉要求或文档核心口径" />
              </div>
            </div>
          </section>

          {/* 第三部分：用途与场景 */}
          <section className="space-y-6">
            <h5 className="flex items-center gap-2 text-sm font-bold text-indigo-600 uppercase tracking-wider">
              <Briefcase className="w-4 h-4" /> 3. 核心用途与使用场景
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">7. 用途 (可多选) <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {PURPOSES.map(p => (
                    <label key={p} className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                      <input disabled={isReadOnly} type="checkbox" defaultChecked={formData.purposes?.includes(p)} className="rounded text-indigo-600" /> {p}
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">8. 使用场景 (可多选) <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {SCENARIOS.map(s => (
                    <label key={s} className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                      <input disabled={isReadOnly} type="checkbox" defaultChecked={formData.usageScenarios?.includes(s)} className="rounded text-indigo-600" /> {s}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 第四部分：资料制作与归口 */}
          <section className="space-y-6">
            <h5 className="flex items-center gap-2 text-sm font-bold text-indigo-600 uppercase tracking-wider">
              <PenTool className="w-4 h-4" /> 4. 制作人、归口部门与效期
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">16. 资料制作人 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} defaultValue={formData.producer} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" placeholder="姓名" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">17. 资料制作部门 (归口) <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} defaultValue={formData.department} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" placeholder="部门全称" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">14. 生效日期 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} type="date" defaultValue={formData.effectiveDate} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">15. 失效日期 <span className="text-rose-500">*</span></label>
                <input required disabled={isReadOnly} type="date" defaultValue={formData.expiryDate} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">18. 上传附件 / 资料原始物料</label>
                <div className="flex gap-2">
                  <div className="flex-1 h-10 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400 bg-slate-50 px-4">
                    <Paperclip className="w-3.5 h-3.5 mr-2" /> 拖拽或点击上传品牌资产源文件
                  </div>
                  {isReadOnly && formData.attachmentUrl && (
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-bold hover:bg-black transition-colors flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> 下载</button>
                  )}
                </div>
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">23. 备注 (Additional Remarks)</label>
                <input disabled={isReadOnly} defaultValue={formData.remarks} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none" placeholder="补充说明事项" />
              </div>
            </div>
          </section>

          {/* 第五部分：审计与生命周期 (系统生成) */}
          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-6">
            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-200 pb-2 flex items-center gap-2">
              <History className="w-4 h-4" /> 5. 系统生命周期审计追踪 (System-Generated)
            </h5>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8 text-[11px]">
              <div className="space-y-1">
                <p className="text-slate-400 font-bold uppercase tracking-tighter">19. 有效状态</p>
                <p className="font-black text-slate-900">{formData.isValid ? '有效 (VALID)' : '待激活/无效'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 font-bold uppercase tracking-tighter">21. 是否过期</p>
                <p className={`font-black ${formData.isExpired ? 'text-rose-600' : 'text-slate-900'}`}>{formData.isExpired ? '是 (EXPIRED)' : '否 (ACTIVE)'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 font-bold uppercase tracking-tighter">22. 是否作废</p>
                <p className="font-black text-slate-900">{formData.isDeprecated ? '是' : '否'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 font-bold uppercase tracking-tighter">31. 下载次数</p>
                <p className="font-black text-slate-900">{formData.downloadCount || 0} 次</p>
              </div>
              
              <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
                <div className="space-y-1">
                  <p className="text-slate-400 font-bold uppercase tracking-tighter">24. 申请人 / 25. 申请时间</p>
                  <p className="font-medium text-slate-800">{formData.applicant || '系统当前用户'} / {formData.applyTime || '--'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-400 font-bold uppercase tracking-tighter">26. 上传人 / 27. 上传时间</p>
                  <p className="font-medium text-slate-800">{formData.uploader || '--'} / {formData.uploadTime || '--'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-400 font-bold uppercase tracking-tighter">28. 资产所有者 (OWNER)</p>
                  <input disabled={isReadOnly} defaultValue={formData.owner || formData.applicant} className="bg-transparent border-b border-slate-200 focus:border-indigo-500 outline-none text-slate-900 font-bold" />
                </div>
                <div className="space-y-1">
                  <p className="text-slate-400 font-bold uppercase tracking-tighter">29. 修改人 / 30. 修改时间</p>
                  <p className="font-medium text-slate-800">{formData.modifier || '--'} / {formData.modifyTime || '--'}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 操作按钮区 */}
          <div className="pt-10 border-t border-slate-100 flex justify-end gap-4">
             {(mode === 'create' || mode === 'edit') && (
               <>
                 <button onClick={() => handleAction('保存草稿')} type="button" className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">保存草稿</button>
                 <button onClick={() => handleAction('提交申请')} type="submit" className="px-10 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 flex items-center gap-2 transition-all active:scale-95">
                   <Send className="w-4 h-4" /> 提交 Brand Gate 审批
                 </button>
               </>
             )}
             {isReadOnly && formData.status === AssetStatus.Under_Review && (
               <div className="flex gap-2 animate-in slide-in-from-right duration-300">
                  <button onClick={() => handleAction('退回')} type="button" className="px-6 py-2.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-amber-100 transition-all"><RotateCcw className="w-4 h-4"/> 退回修改</button>
                  <button onClick={() => handleAction('转办')} type="button" className="px-6 py-2.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-100 transition-all"><ArrowRightLeft className="w-4 h-4"/> 转办任务</button>
                  <button onClick={() => handleAction('通过')} type="button" className="px-8 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 flex items-center gap-2 hover:bg-emerald-700 transition-all"><CheckCircle2 className="w-4 h-4" /> 批准发布</button>
               </div>
             )}
             {isReadOnly && formData.status === AssetStatus.Approved && (
               <button type="button" className="px-8 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-black transition-all flex items-center gap-2"><Download className="w-4 h-4" /> 授权下载资产</button>
             )}
          </div>
        </form>
      </div>

      {/* 审计日志列表展示 (始终可见，记录历史) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/20">
          <h5 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-slate-400" /> 审批与操作历史记录 (Audit Logs)
          </h5>
        </div>
        <div className="p-0">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase font-black tracking-widest text-[9px]">
              <tr>
                <th className="px-8 py-3">执行时间</th>
                <th className="px-8 py-3">执行人</th>
                <th className="px-8 py-3">动作</th>
                <th className="px-8 py-3">审批意见 / 备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(formData.logs || []).map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-4 text-slate-500 font-mono">{log.time}</td>
                  <td className="px-8 py-4 font-bold text-slate-800">{log.user}</td>
                  <td className="px-8 py-4"><span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded text-[9px] font-black uppercase tracking-tighter">{log.action}</span></td>
                  <td className="px-8 py-4 text-slate-500 italic font-medium">{log.comment || '--'}</td>
                </tr>
              ))}
              {(!formData.logs || formData.logs.length === 0) && (
                <tr><td colSpan={4} className="px-8 py-10 text-center text-slate-400 font-bold uppercase tracking-widest">暂无操作记录</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- 组件: 任务审批中心 ---
const ApprovalView: React.FC<{ onSelect: (a: Asset) => void }> = ({ onSelect }) => {
  const pending = MOCK_ASSETS.filter(a => a.status === AssetStatus.Under_Review || a.status === AssetStatus.Draft);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-600" /> Brand Gate 任务处理中心
        </h4>
        <div className="flex gap-2 text-xs font-bold text-slate-400">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 待办事项: {pending.length} 项</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 uppercase text-[10px] font-black tracking-widest">
            <tr>
              <th className="px-8 py-4">资产基本信息</th>
              <th className="px-8 py-4">分类/语言</th>
              <th className="px-8 py-4">合规性预警</th>
              <th className="px-8 py-4 text-right">管理操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pending.map(asset => (
              <tr key={asset.assetId} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-[10px] uppercase shadow-inner border border-indigo-100">{asset.assetType}</div>
                    <div className="cursor-pointer" onClick={() => onSelect(asset)}>
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{asset.assetName}</p>
                      <p className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-tighter">{asset.assetId}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <StatusBadge type="level" level={asset.assetLevel} />
                  <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-tighter">版本: {asset.version} ({asset.language === 'zh' ? '中' : '英'})</p>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-400 font-medium">失效日: {asset.expiryDate}</span>
                    <span className="text-[10px] text-rose-500 font-black flex items-center gap-1 uppercase tracking-tighter bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100 w-fit"><AlertTriangle className="w-3 h-3" /> SLA: 紧急</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-right whitespace-nowrap">
                   <button onClick={() => onSelect(asset)} className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">详情处理</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 主视图: 控制面板 (Dashboard - 还原高保真样式) ---
const DashboardView = () => {
  const barData = [
    { name: 'A级资产', value: 2 }, { name: 'B级资产', value: 5 }, { name: 'C级资产', value: 12 }, { name: 'D级资产', value: 4 },
  ];
  const pieData = [
    { name: '已批准', value: 18, fill: '#10b981' },
    { name: '审核中', value: 4, fill: '#3b82f6' },
    { name: '草稿', value: 3, fill: '#94a3b8' },
    { name: '已过期', value: 2, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '总资产数量', val: '156', color: 'text-indigo-600', sub: '↑ 12% 较上月', icon: Files },
          { label: '待办审批', val: '3', color: 'text-amber-600', sub: '系统自动提醒', icon: ClipboardCheck },
          { label: '本期下载量', val: '2,401', color: 'text-emerald-600', sub: '↑ 5% 环比增长', icon: Download },
          { label: '效期预警', val: '2', color: 'text-rose-600', sub: '需立即跟进', icon: AlertTriangle }
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{s.label}</p>
                <h3 className={`text-3xl font-black mt-1 ${s.color}`}>{s.val}</h3>
              </div>
              <div className={`p-2 rounded-xl bg-slate-50 group-hover:bg-indigo-50 transition-colors`}>
                <s.icon className={`w-5 h-5 ${s.color.replace('text-', 'text-opacity-70 text-')}`} />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-bold uppercase tracking-tight">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h4 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-indigo-500" /> 全球品牌资产定级分布
          </h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 800}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={45}>
                   {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h4 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-emerald-500" /> 资产全生命周期状态分析
          </h4>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900">27</span>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">总统计项</span>
            </div>
          </div>
          <div className="mt-6 space-y-2 text-xs font-bold uppercase tracking-tight">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-slate-600">
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: d.fill}}></div><span>{d.name}</span></div>
                <span className="text-slate-900 font-black">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 视图: 资产库 (Library - 高保真样式) ---
const LibraryView = ({ onSelectAsset }: { onSelectAsset: (a: Asset) => void }) => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '全部',
    businessLine: '',
    isValid: 'all',
    isExpired: 'all',
    isDeprecated: 'all'
  });

  const filtered = useMemo(() => {
    return MOCK_ASSETS.filter(a => {
      const matchesSearch = 
        a.assetName.toLowerCase().includes(search.toLowerCase()) || 
        a.assetId.toLowerCase().includes(search.toLowerCase()) ||
        a.producer.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = filters.category === '全部' || a.assetCategory === filters.category;
      const matchesBizLine = !filters.businessLine || a.businessLine.toLowerCase().includes(filters.businessLine.toLowerCase());
      const matchesValid = filters.isValid === 'all' || (filters.isValid === 'valid' ? a.isValid : !a.isValid);
      const matchesExpired = filters.isExpired === 'all' || (filters.isExpired === 'yes' ? a.isExpired : !a.isExpired);
      const matchesDeprecated = filters.isDeprecated === 'all' || (filters.isDeprecated === 'yes' ? a.isDeprecated : !a.isDeprecated);

      return matchesSearch && matchesCategory && matchesBizLine && matchesValid && matchesExpired && matchesDeprecated;
    });
  }, [search, filters]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* 搜索过滤栏 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative flex-1 w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium" 
              placeholder="检索品牌资产名称、ID或归口人..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button 
              onClick={() => setShowFilters(!showFilters)} 
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all border ${showFilters ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
            >
              <Filter className="w-3.5 h-3.5" /> 智能筛选
            </button>
            <button className="flex-1 md:flex-none px-4 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
              <Cloud className="w-3.5 h-3.5" /> 发布钉钉云盘
            </button>
            <button className="flex-1 md:flex-none px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
              <CloudUpload className="w-3.5 h-3.5" /> 发布谷歌云盘
            </button>
            <button className="flex-1 md:flex-none px-4 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg shadow-slate-900/10">
              <Download className="w-3.5 h-3.5" /> 批量导出
            </button>
          </div>
        </div>

        {/* 智能筛选面板 (新增) */}
        {showFilters && (
          <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 animate-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">资产分类</label>
                <select 
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                >
                  <option value="全部">全部分类</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">关联业务/产品线</label>
                <input 
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                  placeholder="搜索业务线..."
                  value={filters.businessLine}
                  onChange={(e) => setFilters({...filters, businessLine: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">有效状态</label>
                <select 
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                  value={filters.isValid}
                  onChange={(e) => setFilters({...filters, isValid: e.target.value})}
                >
                  <option value="all">不限</option>
                  <option value="valid">有效</option>
                  <option value="invalid">无效</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">是否过期</label>
                <select 
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                  value={filters.isExpired}
                  onChange={(e) => setFilters({...filters, isExpired: e.target.value})}
                >
                  <option value="all">不限</option>
                  <option value="yes">已过期</option>
                  <option value="no">未过期</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">是否作废</label>
                <select 
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                  value={filters.isDeprecated}
                  onChange={(e) => setFilters({...filters, isDeprecated: e.target.value})}
                >
                  <option value="all">不限</option>
                  <option value="yes">已作废</option>
                  <option value="no">未作废</option>
                </select>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/50 flex justify-end gap-3">
              <button 
                onClick={() => setFilters({category: '全部', businessLine: '', isValid: 'all', isExpired: 'all', isDeprecated: 'all'})}
                className="text-[10px] font-black text-slate-400 uppercase hover:text-rose-500 transition-colors"
              >
                重置筛选条件
              </button>
              <div className="flex-1"></div>
              <div className="text-[10px] font-black text-indigo-600 uppercase flex items-center gap-2">
                <Info className="w-3.5 h-3.5" /> 符合条件资产: {filtered.length} 项
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map(asset => (
          <div key={asset.assetId} onClick={() => onSelectAsset(asset)} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="aspect-[16/10] bg-slate-50 relative overflow-hidden flex items-center justify-center border-b border-slate-100">
              <FileText className="w-20 h-20 text-slate-100 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                 <StatusBadge type="level" level={asset.assetLevel} />
                 <StatusBadge type="status" status={asset.status} />
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded border border-slate-100 text-[9px] font-black uppercase tracking-widest text-slate-500 shadow-sm">{asset.language === 'zh' ? 'ZH-CN' : 'EN-US'}</div>
              {asset.isExpired && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-500/90 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">已过期</div>
              )}
            </div>
            <div className="p-5">
              <h5 className="font-bold text-slate-900 truncate mb-1 group-hover:text-indigo-600 transition-colors" title={asset.assetName}>{asset.assetName}</h5>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3">{asset.assetId} · {asset.version}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                 <span className="px-1.5 py-0.5 bg-slate-100 text-[9px] font-black text-slate-500 rounded uppercase tracking-tighter">{asset.assetType}</span>
                 <span className="px-1.5 py-0.5 bg-slate-100 text-[9px] font-black text-slate-500 rounded uppercase tracking-tighter">{asset.assetCategory}</span>
                 <span className="px-1.5 py-0.5 bg-indigo-50 text-[9px] font-black text-indigo-500 rounded uppercase tracking-tighter">{asset.businessLine}</span>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-black uppercase tracking-tighter">
                 <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[8px]">{asset.producer[0]}</div>
                    {asset.producer}
                 </div>
                 <span>生效: {asset.effectiveDate}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 bg-white rounded-2xl border border-dashed border-slate-200 text-center space-y-4">
            <Search className="w-12 h-12 text-slate-200 mx-auto" />
            <div className="space-y-1">
              <p className="font-black text-slate-900 uppercase tracking-widest text-sm">未找到匹配资产</p>
              <p className="text-xs text-slate-400 font-medium">请尝试调整搜索关键词或重置智能筛选条件</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- 主应用入口 ---
const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'library' | 'approvals' | 'requests' | 'detail'>('dashboard');
  const [selectedAsset, setSelectedAsset] = useState<Asset | undefined>(undefined);
  const [lang, setLang] = useState<'zh' | 'en'>('zh');

  // 到期控制逻辑
  useEffect(() => {
    const today = new Date();
    MOCK_ASSETS.forEach(a => {
      const expiryDate = new Date(a.expiryDate);
      if (expiryDate < today && a.status === AssetStatus.Approved) {
        a.status = AssetStatus.Expired;
        a.isExpired = true;
        a.logs.push(createLog('系统监控', '检测到资产已过失效日期，状态自动流转为失效'));
      }
    });
  }, []);

  const navItems = [
    { id: 'dashboard', icon: LayoutGrid, label: '控制面板' },
    { id: 'library', icon: Layers, label: '资产中心' },
    { id: 'approvals', icon: ClipboardCheck, label: '审批工作台', badge: 3 },
    { id: 'requests', icon: PenTool, label: '制作提报' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans selection:bg-indigo-100">
      {/* 侧边导航 */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-8 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-indigo-500 rounded-2xl flex items-center justify-center text-white font-black italic shadow-lg shadow-indigo-500/10">B</div>
          <div><h1 className="text-white font-black tracking-tight text-lg">BAMS</h1><p className="text-[10px] text-slate-500 font-black tracking-widest uppercase mt-0.5">Brand Governance</p></div>
        </div>
        <nav className="flex-1 py-8 px-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveView(item.id as any)} className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all group ${activeView === item.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'hover:bg-slate-800 hover:text-white text-slate-400'}`}>
              <div className="flex items-center gap-3"><item.icon className="w-4 h-4" /><span className="text-sm font-bold tracking-tight">{item.label}</span></div>
              {item.badge && <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${activeView === item.id ? 'bg-white text-indigo-600' : 'bg-rose-500 text-white'}`}>{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="p-6">
           <div className="bg-slate-800/40 p-5 rounded-2xl border border-white/5 space-y-4">
             <button onClick={() => setLang(l => l === 'zh' ? 'en' : 'zh')} className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/5 text-slate-400 rounded-xl text-[10px] font-black uppercase border border-white/10 hover:bg-white/10 transition-all">
               <Languages className="w-3.5 h-3.5" /> {lang === 'zh' ? 'Switch to English' : '切换为中文'}
             </button>
             <div className="flex items-center gap-2 px-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Server Secure</span>
             </div>
           </div>
        </div>
      </aside>

      {/* 主工作区 */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-20 sticky top-0 backdrop-blur-md bg-opacity-90">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-5 bg-indigo-600 rounded-full"></div>
            <h2 className="text-lg font-black text-slate-900 tracking-tight uppercase tracking-widest">
              {navItems.find(n => n.id === activeView)?.label || '资产详情视图'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <button className="relative p-2.5 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"><Bell className="w-5 h-5" /><span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span></button>
             <div className="h-8 w-px bg-slate-200 mx-2"></div>
             <div className="flex items-center gap-3 pl-2 group cursor-pointer">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-black text-slate-900 leading-none group-hover:text-indigo-600 transition-colors">Governance Admin</p>
                  <p className="text-[9px] text-slate-400 font-black uppercase mt-1 tracking-tighter">System Administrator</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-indigo-200 transition-all">
                  <UserCircle className="w-7 h-7" />
                </div>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {activeView === 'dashboard' && <DashboardView />}
            {activeView === 'library' && <LibraryView onSelectAsset={(a) => { setSelectedAsset(a); setActiveView('detail'); }} />}
            {activeView === 'approvals' && <ApprovalView onSelect={(a) => { setSelectedAsset(a); setActiveView('detail'); }} />}
            {activeView === 'requests' && <RequestDetailView mode="create" onBack={() => setActiveView('dashboard')} />}
            {activeView === 'detail' && <RequestDetailView initialAsset={selectedAsset} mode={selectedAsset?.status === AssetStatus.Draft ? 'edit' : 'view'} onBack={() => setActiveView('library')} />}
          </div>
        </div>

        <footer className="p-4 bg-white border-t border-slate-200 sticky bottom-0 z-20 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600"><ShieldCheck className="w-4 h-4" /></div>
              <p className="text-xs text-slate-500 font-bold tracking-tight">
                <span className="font-black text-slate-900 uppercase">品牌治理合规:</span> 未提交申请的资产不得进入制作环节。单一事实来源，责任可追溯。
              </p>
            </div>
            <button onClick={() => setActiveView('requests')} className="px-8 py-2.5 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-2xl shadow-indigo-600/30 flex items-center gap-2 transition-all active:scale-95 group">
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" /> 发起新制作提报
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
