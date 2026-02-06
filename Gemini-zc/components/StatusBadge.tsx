
import React from 'react';
import { AssetStatus, AssetLevel } from '../types';

interface StatusBadgeProps {
  status?: AssetStatus;
  level?: AssetLevel;
  type: 'status' | 'level';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, level, type }) => {
  if (type === 'status') {
    const statusStyles = {
      [AssetStatus.Approved]: 'bg-green-100 text-green-800 border-green-200',
      [AssetStatus.Under_Review]: 'bg-blue-100 text-blue-800 border-blue-200',
      [AssetStatus.Draft]: 'bg-slate-100 text-slate-800 border-slate-200',
      [AssetStatus.Deprecated]: 'bg-gray-100 text-gray-800 border-gray-200',
      [AssetStatus.Rejected]: 'bg-red-100 text-red-800 border-red-200',
    };
    
    const statusLabels = {
      [AssetStatus.Approved]: '已批准',
      [AssetStatus.Under_Review]: '审核中',
      [AssetStatus.Draft]: '草稿',
      [AssetStatus.Deprecated]: '已废弃',
      [AssetStatus.Rejected]: '已拒绝',
    };

    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusStyles[status!]}`}>
        {statusLabels[status!]}
      </span>
    );
  }

  const levelStyles = {
    [AssetLevel.A]: 'bg-rose-500 text-white',
    [AssetLevel.B]: 'bg-orange-500 text-white',
    [AssetLevel.C]: 'bg-emerald-500 text-white',
    [AssetLevel.D]: 'bg-slate-500 text-white',
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${levelStyles[level!]}`}>
      {level}级资产
    </span>
  );
};

export default StatusBadge;
