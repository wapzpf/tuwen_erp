import React from "react";
import { Users, Search, Filter, Plus, Phone, Mail, MapPin, Star } from "lucide-react";

const MOCK_SUPPLIERS = [
  { id: "GY001", name: "兴旺印刷厂", type: "印刷加工", contact: "张经理", phone: "13800138000", rating: 4.8, status: "正常" },
  { id: "GY002", name: "大华标识", type: "发光字/标识", contact: "李工", phone: "13912345678", rating: 4.5, status: "正常" },
  { id: "GY003", name: "彩虹喷绘", type: "喷绘写真", contact: "王小姐", phone: "13788889999", rating: 4.2, status: "正常" },
  { id: "GY004", name: "晨光文具", type: "办公耗材", contact: "赵老板", phone: "13600001111", rating: 4.0, status: "暂停" },
];

export default function Supplier() {
  return (
    <div className="p-4 space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Users className="w-5 h-5 text-gray-600" />
          <span>供应商管理</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-[#0F172A] text-white px-4 py-1.5 rounded text-sm font-bold flex items-center space-x-1 shadow-sm hover:bg-red-700">
            <Plus className="w-4 h-4" />
            <span>新增供应商</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
            <tr>
              <th className="p-3 font-medium">供应商编号</th>
              <th className="p-3 font-medium">供应商名称</th>
              <th className="p-3 font-medium">业务类型</th>
              <th className="p-3 font-medium">联系人</th>
              <th className="p-3 font-medium">联系电话</th>
              <th className="p-3 font-medium">评分</th>
              <th className="p-3 font-medium">状态</th>
              <th className="p-3 font-medium text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_SUPPLIERS.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 font-mono text-blue-600">{item.id}</td>
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3 text-gray-600">{item.type}</td>
                <td className="p-3">{item.contact}</td>
                <td className="p-3">{item.phone}</td>
                <td className="p-3">
                  <div className="flex items-center space-x-1 text-orange-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-gray-600">{item.rating}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    item.status === "正常" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <button className="text-blue-600 hover:underline">详情</button>
                  <span className="mx-2 text-gray-200">|</span>
                  <button className="text-gray-600 hover:underline">编辑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
