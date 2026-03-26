import React from "react";
import { ExternalLink, Search, Filter, Plus, FileText, CheckCircle2, Clock } from "lucide-react";

const MOCK_OUTSOURCING = [
  { id: "WX20220927001", supplier: "兴旺印刷厂", item: "铜版纸名片-50盒", amount: 1200, status: "待收货", date: "2022-09-27 10:00", contact: "张经理" },
  { id: "WX20220927002", supplier: "大华标识", item: "不锈钢发光字-1套", amount: 3500, status: "制作中", date: "2022-09-26 15:30", contact: "李工" },
  { id: "WX20220927003", supplier: "彩虹喷绘", item: "户外喷绘-50平米", amount: 800, status: "已结算", date: "2022-09-25 09:15", contact: "王小姐" },
];

export default function Outsourcing() {
  return (
    <div className="p-4 space-y-4 animate-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <ExternalLink className="w-5 h-5 text-green-600" />
          <span>外协管理</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-[#0F172A] text-white px-4 py-1.5 rounded text-sm font-bold flex items-center space-x-1 shadow-sm hover:bg-red-700">
            <Plus className="w-4 h-4" />
            <span>新建外协单</span>
          </button>
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-1.5 rounded text-sm hover:bg-gray-50 flex items-center space-x-1">
            <Filter className="w-4 h-4" />
            <span>筛选</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-blue-50 border border-blue-100 p-4 rounded shadow-sm">
          <div className="text-sm text-blue-600 font-bold mb-1">待接单</div>
          <div className="text-3xl font-bold text-blue-700">5</div>
        </div>
        <div className="bg-orange-50 border border-orange-100 p-4 rounded shadow-sm">
          <div className="text-sm text-orange-600 font-bold mb-1">制作中</div>
          <div className="text-3xl font-bold text-orange-700">12</div>
        </div>
        <div className="bg-green-50 border border-green-100 p-4 rounded shadow-sm">
          <div className="text-sm text-green-600 font-bold mb-1">待收货</div>
          <div className="text-3xl font-bold text-green-700">8</div>
        </div>
        <div className="bg-gray-50 border border-gray-100 p-4 rounded shadow-sm">
          <div className="text-sm text-gray-600 font-bold mb-1">本月结算</div>
          <div className="text-3xl font-bold text-gray-700">¥12,450.00</div>
        </div>
      </div>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
            <tr>
              <th className="p-3 font-medium">外协单号</th>
              <th className="p-3 font-medium">供应商</th>
              <th className="p-3 font-medium">项目内容</th>
              <th className="p-3 font-medium">金额</th>
              <th className="p-3 font-medium">状态</th>
              <th className="p-3 font-medium">下单日期</th>
              <th className="p-3 font-medium">联系人</th>
              <th className="p-3 font-medium text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_OUTSOURCING.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 font-mono text-blue-600">{item.id}</td>
                <td className="p-3 font-medium">{item.supplier}</td>
                <td className="p-3 text-gray-600">{item.item}</td>
                <td className="p-3 font-bold text-[#0F172A]">¥{item.amount.toFixed(2)}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    item.status === "制作中" ? "bg-orange-100 text-orange-600" :
                    item.status === "待收货" ? "bg-blue-100 text-blue-600" :
                    item.status === "已结算" ? "bg-green-100 text-green-600" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-3 text-gray-500">{item.date}</td>
                <td className="p-3">{item.contact}</td>
                <td className="p-3 text-center">
                  <button className="text-blue-600 hover:underline">详情</button>
                  <span className="mx-2 text-gray-200">|</span>
                  <button className="text-green-600 hover:underline">收货</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
