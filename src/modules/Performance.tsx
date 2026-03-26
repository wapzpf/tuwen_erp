import React from "react";
import { BarChart3, TrendingUp, Users, DollarSign, Package, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";

const PERFORMANCE_DATA = [
  { name: "09-20", sales: 4000, orders: 24 },
  { name: "09-21", sales: 3000, orders: 18 },
  { name: "09-22", sales: 2000, orders: 15 },
  { name: "09-23", sales: 2780, orders: 20 },
  { name: "09-24", sales: 1890, orders: 12 },
  { name: "09-25", sales: 2390, orders: 16 },
  { name: "09-26", sales: 3490, orders: 22 },
];

const CATEGORY_DATA = [
  { name: "彩色打印", value: 45 },
  { name: "广告类", value: 25 },
  { name: "印刷类", value: 15 },
  { name: "后道加工", value: 10 },
  { name: "其它", value: 5 },
];

export default function Performance() {
  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <span>我的绩效</span>
        </h2>
        <div className="flex items-center space-x-2 bg-white border border-gray-200 px-3 py-1.5 rounded text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>2022-09-20 至 2022-09-26</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { title: "总销售额", value: "¥24,560.00", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
          { title: "订单总数", value: "127", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
          { title: "新增客户", value: "12", icon: Users, color: "text-orange-600", bg: "bg-orange-50" },
          { title: "业绩达成率", value: "85%", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded shadow-sm border border-gray-200 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{stat.title}</span>
              <div className={`${stat.bg} ${stat.color} p-1.5 rounded-full`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-green-500 flex items-center space-x-1">
              <TrendingUp className="w-3 h-3" />
              <span>较上周 +12.5%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8 bg-white rounded shadow-sm border border-gray-200 p-4 space-y-4">
          <div className="font-bold text-base text-gray-700">销售趋势</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_DATA}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "12px" }}
                  cursor={{ stroke: "#4f46e5", strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="sales" stroke="#4f46e5" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-span-4 bg-white rounded shadow-sm border border-gray-200 p-4 space-y-4">
          <div className="font-bold text-base text-gray-700">业务占比</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} width={60} />
                <Tooltip 
                   contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "12px" }}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
