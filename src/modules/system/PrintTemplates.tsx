import React, { useState } from "react";
import { Printer, FileText, Tags, Layout, Plus, Search, Trash2, Edit3, Eye, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface Template {
  id: string;
  name: string;
  type: "delivery" | "label" | "receipt" | "contract";
  isDefault: boolean;
  lastModified: string;
  previewUrl: string;
}

interface PrintTemplatesProps {
  onBack?: () => void;
}

export default function PrintTemplates({ onBack }: PrintTemplatesProps) {
  const [templates, setTemplates] = useState<Template[]>([
    { id: "1", name: "标准送货单-A5横版", type: "delivery", isDefault: true, lastModified: "2026-03-20", previewUrl: "https://picsum.photos/seed/print1/400/300" },
    { id: "2", name: "精简送货单-80mm热敏", type: "delivery", isDefault: false, lastModified: "2026-03-15", previewUrl: "https://picsum.photos/seed/print2/400/300" },
    { id: "3", name: "通用不干胶标签-40x30mm", type: "label", isDefault: true, lastModified: "2026-03-22", previewUrl: "https://picsum.photos/seed/print3/400/300" },
    { id: "4", name: "客户对账单-A4竖版", type: "receipt", isDefault: true, lastModified: "2026-03-10", previewUrl: "https://picsum.photos/seed/print4/400/300" },
    { id: "5", name: "业务合同模板-标准版", type: "contract", isDefault: true, lastModified: "2026-03-05", previewUrl: "https://picsum.photos/seed/print5/400/300" },
  ]);

  const [activeType, setActiveType] = useState<string>("all");

  const filteredTemplates = activeType === "all" 
    ? templates 
    : templates.filter(t => t.type === activeType);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-12 flex justify-between items-end">
        <div className="flex items-center space-x-6">
          {onBack && (
            <button 
              onClick={onBack}
              className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-200 transition-all shadow-sm group"
            >
              <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black text-slate-900">打印模板</h2>
            <p className="text-slate-400 font-medium mt-1">管理送货单、标签、对账单等各类业务单据的打印样式</p>
          </div>
        </div>
        <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center space-x-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
          <Plus className="w-5 h-5" />
          <span>新增模板</span>
        </button>
      </div>

      <div className="flex items-center space-x-2 mb-8 bg-slate-100 p-1.5 rounded-2xl w-fit">
        {[
          { id: "all", name: "全部模板", icon: <Layout className="w-4 h-4" /> },
          { id: "delivery", name: "送货单", icon: <FileText className="w-4 h-4" /> },
          { id: "label", name: "标签", icon: <Tags className="w-4 h-4" /> },
          { id: "receipt", name: "对账单", icon: <Printer className="w-4 h-4" /> },
          { id: "contract", name: "合同", icon: <FileText className="w-4 h-4" /> },
        ].map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveType(type.id)}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${
              activeType === type.id 
                ? "bg-white text-slate-900 shadow-sm" 
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {type.icon}
            <span>{type.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden group hover:border-slate-200 transition-all">
            <div className="aspect-[4/3] bg-slate-50 relative overflow-hidden">
              <img 
                src={template.previewUrl} 
                alt={template.name}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100">
                <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 hover:scale-110 transition-transform shadow-xl">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 hover:scale-110 transition-transform shadow-xl">
                  <Edit3 className="w-5 h-5" />
                </button>
              </div>
              {template.isDefault && (
                <div className="absolute top-6 left-6 bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-lg">
                  默认使用
                </div>
              )}
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-black text-slate-900 text-lg line-clamp-1">{template.name}</h3>
                <button className="text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">最后修改</span>
                  <span className="text-xs font-bold text-slate-600">{template.lastModified}</span>
                </div>
                <button className="text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest">设计模板</button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Placeholder */}
        <button className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[40px] p-8 flex flex-col items-center justify-center text-slate-300 hover:border-slate-300 hover:text-slate-400 transition-all min-h-[300px] group">
          <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8" />
          </div>
          <span className="font-black text-sm">新增打印模板</span>
        </button>
      </div>
    </div>
  );
}
