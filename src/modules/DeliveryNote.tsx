import React from "react";
import { Truck, Search, Filter, Plus, FileText, CheckCircle2, Clock, MapPin } from "lucide-react";

const MOCK_DELIVERIES = [
  { id: "SH20220927001", customer: "甲乙传媒", address: "上海市浦东新区张江高科技园区", status: "待送货", date: "2022-09-27 14:00", courier: "张小龙" },
  { id: "SH20220927002", customer: "丙丁广告", address: "上海市静安区南京西路123号", status: "送货中", date: "2022-09-27 11:30", courier: "李小明" },
  { id: "SH20220927003", customer: "个人客户", address: "上海市徐汇区龙华路456号", status: "已送达", date: "2022-09-26 16:45", courier: "王小五" },
];

export default function DeliveryNote() {
  return (
    <div className="p-4 space-y-4 animate-in slide-in-from-bottom duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Truck className="w-5 h-5 text-slate-900" />
          <span>送货单管理</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-[#0F172A] text-white px-4 py-1.5 rounded text-sm font-bold flex items-center space-x-1 shadow-sm hover:bg-slate-800">
            <Plus className="w-4 h-4" />
            <span>新建送货单</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
            <tr>
              <th className="p-3 font-medium">送货单号</th>
              <th className="p-3 font-medium">客户名称</th>
              <th className="p-3 font-medium">送货地址</th>
              <th className="p-3 font-medium">状态</th>
              <th className="p-3 font-medium">送货时间</th>
              <th className="p-3 font-medium">送货员</th>
              <th className="p-3 font-medium text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_DELIVERIES.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 font-mono text-blue-600">{item.id}</td>
                <td className="p-3 font-medium">{item.customer}</td>
                <td className="p-3 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span>{item.address}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    item.status === "送货中" ? "bg-orange-100 text-orange-600" :
                    item.status === "待送货" ? "bg-blue-100 text-blue-600" :
                    item.status === "已送达" ? "bg-green-100 text-green-600" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-3 text-gray-500">{item.date}</td>
                <td className="p-3">{item.courier}</td>
                <td className="p-3 text-center">
                  <button className="text-blue-600 hover:underline">详情</button>
                  <span className="mx-2 text-gray-200">|</span>
                  <button className="text-slate-900 hover:underline">打印</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
