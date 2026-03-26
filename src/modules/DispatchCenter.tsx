import React from "react";
import { LayoutGrid, CheckCircle2, Clock, AlertCircle, Zap } from "lucide-react";

const MOCK_ORDERS = [
  { id: "DZ20220927001", customer: "甲乙传媒", item: "彩色打印-铜版纸", qty: 100, status: "生产中", deadline: "2022-09-27 15:00", operator: "张三" },
  { id: "DZ20220927002", customer: "丙丁广告", item: "广告标识牌-亚克力", qty: 5, status: "待生产", deadline: "2022-09-28 10:00", operator: "李四" },
  { id: "DZ20220927003", customer: "个人客户", item: "黑白打印-普通纸", qty: 50, status: "已完成", deadline: "2022-09-27 12:00", operator: "王五" },
  { id: "DZ20220927004", customer: "戊己装饰", item: "写真喷绘-背胶", qty: 20, status: "外协中", deadline: "2022-09-29 17:00", operator: "外部供应商" },
];

export default function DispatchCenter() {
  return (
    <div className="p-4 space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <LayoutGrid className="w-5 h-5 text-orange-600" />
          <span>调度中心</span>
        </h2>
        <div className="flex space-x-2">
          <div className="flex items-center space-x-1 bg-blue-50 text-blue-600 px-3 py-1 rounded text-sm border border-blue-100">
            <Clock className="w-3 h-3" />
            <span>待生产: 12</span>
          </div>
          <div className="flex items-center space-x-1 bg-orange-50 text-orange-600 px-3 py-1 rounded text-sm border border-orange-100">
            <Zap className="w-3 h-3" />
            <span>生产中: 5</span>
          </div>
          <div className="flex items-center space-x-1 bg-green-50 text-green-600 px-3 py-1 rounded text-sm border border-green-100">
            <CheckCircle2 className="w-3 h-3" />
            <span>已完成: 45</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
            <tr>
              <th className="p-3 font-medium">订单编号</th>
              <th className="p-3 font-medium">客户名称</th>
              <th className="p-3 font-medium">制作项目</th>
              <th className="p-3 font-medium">数量</th>
              <th className="p-3 font-medium">当前状态</th>
              <th className="p-3 font-medium">交货时间</th>
              <th className="p-3 font-medium">操作人</th>
              <th className="p-3 font-medium text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 font-mono text-blue-600">{order.id}</td>
                <td className="p-3 font-medium">{order.customer}</td>
                <td className="p-3 text-gray-600">{order.item}</td>
                <td className="p-3">{order.qty}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    order.status === "生产中" ? "bg-orange-100 text-orange-600" :
                    order.status === "待生产" ? "bg-blue-100 text-blue-600" :
                    order.status === "已完成" ? "bg-green-100 text-green-600" :
                    "bg-purple-100 text-purple-600"
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-3 text-gray-500">{order.deadline}</td>
                <td className="p-3">{order.operator}</td>
                <td className="p-3 text-center">
                  <button className="text-blue-600 hover:underline">详情</button>
                  <span className="mx-2 text-gray-200">|</span>
                  <button className="text-[#0F172A] hover:underline">调度</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
