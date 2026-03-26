import React, { useState } from "react";
import { 
  Search, 
  X,
  Copy,
  Check,
  Filter, 
  RefreshCcw, 
  ChevronRight, 
  MoreVertical,
  Calendar,
  User,
  UserCheck,
  CreditCard,
  Clock,
  LayoutGrid,
  CheckCircle2,
  AlertCircle,
  Package,
  ArrowRight,
  Trash2
} from "lucide-react";
import { motion } from "motion/react";

interface Order {
  id: string;
  orderNo: string;
  customer: string;
  product: string;
  qty: number;
  unit: string;
  amount: number;
  status: "pending" | "processing" | "shipping" | "completed" | "returned";
  date: string;
  customerType: "member" | "regular" | "credit";
}

const MOCK_ORDERS: Order[] = [
  { id: "1", orderNo: "ORD20260326001", customer: "上海华联印刷有限公司", product: "A4画册-100P", qty: 500, unit: "本", amount: 12500, status: "processing", date: "2026-03-26 09:30", customerType: "member" },
  { id: "2", orderNo: "ORD20260326002", customer: "杭州阿里巴巴网络技术", product: "名片-300g铜版纸", qty: 20, unit: "盒", amount: 800, status: "pending", date: "2026-03-26 10:15", customerType: "regular" },
  { id: "3", orderNo: "ORD20260325005", customer: "北京字节跳动科技有限公司", product: "手提袋-白卡纸", qty: 2000, unit: "个", amount: 4500, status: "shipping", date: "2026-03-25 15:20", customerType: "credit" },
  { id: "4", orderNo: "ORD20260325001", customer: "深圳腾讯计算机系统", product: "精装礼盒-定制", qty: 100, unit: "套", amount: 8800, status: "completed", date: "2026-03-25 09:00", customerType: "member" },
  { id: "5", orderNo: "ORD20260325012", customer: "广州网易计算机系统", product: "折页-三折页", qty: 5000, unit: "张", amount: 1500, status: "completed", date: "2026-03-25 11:45", customerType: "regular" },
  { id: "6", orderNo: "ORD20260324008", customer: "成都龙湖地产", product: "宣传单页-双面", qty: 10000, unit: "张", amount: 2200, status: "returned", date: "2026-03-24 14:30", customerType: "credit" },
  { id: "7", orderNo: "ORD20260324003", customer: "南京苏宁易购", product: "不干胶标签", qty: 50, unit: "卷", amount: 3500, status: "completed", date: "2026-03-24 10:00", customerType: "member" },
  { id: "8", orderNo: "ORD20260324015", customer: "武汉斗鱼网络科技", product: "定制鼠标垫", qty: 300, unit: "个", amount: 2400, status: "completed", date: "2026-03-24 16:45", customerType: "regular" },
  { id: "9", orderNo: "ORD20260323002", customer: "西安曲江文旅", product: "景区门票-防伪", qty: 50000, unit: "张", amount: 7500, status: "processing", date: "2026-03-23 09:20", customerType: "credit" },
  { id: "10", orderNo: "ORD20260323022", customer: "青岛海尔集团", product: "产品说明书", qty: 2000, unit: "本", amount: 5600, status: "completed", date: "2026-03-23 14:10", customerType: "member" },
  { id: "11", orderNo: "ORD20260322005", customer: "大连万达集团", product: "电影海报-大尺寸", qty: 100, unit: "张", amount: 1200, status: "shipping", date: "2026-03-22 10:30", customerType: "regular" },
  { id: "12", orderNo: "ORD20260322011", customer: "重庆长安汽车", product: "车主手册", qty: 1000, unit: "本", amount: 15000, status: "processing", date: "2026-03-22 15:50", customerType: "member" },
  { id: "13", orderNo: "ORD20260321001", customer: "长沙文和友", product: "外卖包装盒", qty: 5000, unit: "个", amount: 3800, status: "completed", date: "2026-03-21 08:45", customerType: "credit" },
  { id: "14", orderNo: "ORD20260321030", customer: "天津一汽丰田", product: "宣传折页", qty: 3000, unit: "张", amount: 900, status: "completed", date: "2026-03-21 16:20", customerType: "regular" },
  { id: "15", orderNo: "ORD20260320008", customer: "沈阳华晨宝马", product: "VIP邀请函", qty: 500, unit: "套", amount: 4500, status: "pending", date: "2026-03-20 11:10", customerType: "member" },
  { id: "16", orderNo: "ORD20260320014", customer: "哈尔滨啤酒", product: "促销易拉宝", qty: 50, unit: "个", amount: 2500, status: "completed", date: "2026-03-20 14:00", customerType: "regular" },
  { id: "17", orderNo: "ORD20260320002", customer: "昆明贝泰妮", product: "化妆品包装盒", qty: 10000, unit: "个", amount: 22000, status: "processing", date: "2026-03-20 09:30", customerType: "credit" },
  { id: "18", orderNo: "ORD20260319025", customer: "贵阳老干妈", product: "瓶身标签", qty: 100000, unit: "张", amount: 8000, status: "completed", date: "2026-03-19 15:15", customerType: "member" },
  { id: "19", orderNo: "ORD20260319003", customer: "南宁东亚糖业", product: "牛皮纸袋", qty: 2000, unit: "个", amount: 3200, status: "shipping", date: "2026-03-19 10:40", customerType: "regular" },
  { id: "20", orderNo: "ORD20260319012", customer: "海口美兰机场", product: "登机牌打印纸", qty: 500, unit: "卷", amount: 11000, status: "completed", date: "2026-03-19 13:25", customerType: "credit" },
];

interface OrderListProps {
  userRole: "老板" | "员工";
  title: string;
  onBack: () => void;
  onOrderClick: (id: string) => void;
}

export default function OrderList({ userRole, title, onBack, onOrderClick }: OrderListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [timeRange, setTimeRange] = useState("week");
  const [customerType, setCustomerType] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, text: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusStyle = (status: Order["status"]) => {
    switch (status) {
      case "pending": return "bg-orange-50 text-orange-600 border-orange-100";
      case "processing": return "bg-blue-50 text-blue-600 border-blue-100";
      case "shipping": return "bg-purple-50 text-purple-600 border-purple-100";
      case "completed": return "bg-green-50 text-green-600 border-green-100";
      case "returned": return "bg-red-50 text-red-600 border-red-100";
      default: return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusLabel = (status: Order["status"]) => {
    switch (status) {
      case "pending": return "待审核";
      case "processing": return "生产中";
      case "shipping": return "待送货";
      case "completed": return "已完成";
      case "returned": return "已退货";
      default: return status;
    }
  };

  const isDateInRange = (dateStr: string, range: string) => {
    const orderDate = new Date(dateStr.replace(/-/g, "/"));
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (range) {
      case "today":
        return orderDate >= today;
      case "yesterday": {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        return orderDate >= yesterday && orderDate < today;
      }
      case "week": {
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return orderDate >= weekAgo;
      }
      case "month": {
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return orderDate >= monthAgo;
      }
      default:
        return true;
    }
  };

  const filteredOrders = MOCK_ORDERS.filter(order => {
    const matchesSearch = 
      order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = customerType === "all" || order.customerType === customerType;
    const matchesTime = isDateInRange(order.date, timeRange);
    
    return matchesSearch && matchesType && matchesTime;
  });

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <div>
            <h2 className="text-2xl font-black text-gray-800">{title}</h2>
            <p className="text-sm text-gray-400">
              查询最近一周的订单记录 (今日: {new Date().getFullYear()}-{String(new Date().getMonth() + 1).padStart(2, '0')}-{String(new Date().getDate()).padStart(2, '0')})
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="搜索订单号/客户/产品..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-10 py-2.5 bg-gray-100 border-transparent rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-[#0F172A]/10 w-80 transition-all shadow-sm group-hover:bg-gray-200 focus:group-hover:bg-white"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-2.5 p-0.5 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            )}
          </div>
          <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
            <RefreshCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Refined Search & Filter Bar (定点杆交互) */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-2xl border border-gray-100 w-fit">
          {[
            { id: "all", label: "全部", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
            { id: "member", label: "会员", icon: <UserCheck className="w-3.5 h-3.5" /> },
            { id: "regular", label: "普通", icon: <User className="w-3.5 h-3.5" /> },
            { id: "credit", label: "挂账", icon: <CreditCard className="w-3.5 h-3.5" /> },
          ].map((c) => {
            const isActive = customerType === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCustomerType(c.id)}
                className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold transition-all z-10 ${
                  isActive ? "text-[#0F172A]" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {React.cloneElement(c.icon as React.ReactElement, { 
                  className: `w-3.5 h-3.5 ${isActive ? "text-[#0F172A]" : "text-gray-400"}` 
                })}
                <span>{c.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCustomerType"
                    className="absolute inset-0 bg-white rounded-lg shadow-sm border border-gray-100 -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 p-1 rounded-xl">
            {[
              { id: "week", label: "本周" },
              { id: "month", label: "本月" },
              { id: "all", label: "全部" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTimeRange(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  timeRange === t.id 
                    ? "bg-white text-gray-800 shadow-sm" 
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="h-6 w-px bg-gray-200 mx-1"></div>
          <button className="flex items-center space-x-1.5 px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-bold hover:bg-black transition-all">
            <Filter className="w-3.5 h-3.5" />
            <span>筛选</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs font-black uppercase tracking-widest border-b border-gray-100">
                <th className="px-6 py-4">订单信息</th>
                <th className="px-6 py-4">客户名称</th>
                <th className="px-6 py-4">产品明细</th>
                <th className="px-6 py-4 text-right">金额</th>
                <th className="px-6 py-4 text-center">状态</th>
                <th className="px-6 py-4">下单时间</th>
                <th className="px-6 py-4 text-center">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, idx) => (
                  <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => onOrderClick(order.id)}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col group/order">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-gray-800">{order.orderNo}</span>
                          <button 
                            onClick={(e) => handleCopy(e, order.orderNo, order.id)}
                            className={`p-1 rounded hover:bg-gray-200 transition-all opacity-0 group-hover/order:opacity-100 ${copiedId === order.id ? 'text-green-500 opacity-100' : 'text-gray-400'}`}
                          >
                            {copiedId === order.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                        <span className="text-xs text-gray-400 mt-0.5 flex items-center">
                          <Package className="w-3 h-3 mr-1" />
                          标准生产单
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3 group/customer relative">
                        <div className="relative">
                          <div className={`w-9 h-9 rounded-2xl flex items-center justify-center font-black text-sm transition-transform group-hover/customer:scale-110 ${
                            order.customerType === "member" ? "bg-amber-100 text-amber-700" :
                            order.customerType === "credit" ? "bg-red-100 text-red-700" :
                            "bg-blue-100 text-blue-700"
                          }`}>
                            {order.customer.charAt(0)}
                          </div>
                          {order.customerType === "member" && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full border-2 border-white flex items-center justify-center">
                              <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-800 group-hover/customer:text-[#0F172A] transition-colors cursor-pointer">{order.customer}</span>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`text-[11px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                              order.customerType === "member" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                              order.customerType === "credit" ? "bg-red-50 text-red-600 border border-red-100" :
                              "bg-gray-50 text-gray-500 border border-gray-100"
                            }`}>
                              {order.customerType === "member" ? "钻石会员" :
                               order.customerType === "credit" ? "挂账客户" : "普通客户"}
                            </span>
                            <span className="text-[11px] text-gray-400 font-medium opacity-0 group-hover/customer:opacity-100 transition-opacity">
                              ID: 100{order.id}
                            </span>
                          </div>
                        </div>
                        
                        {/* Hover Quick Action */}
                        <div className="absolute left-full ml-4 opacity-0 group-hover/customer:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 pointer-events-none group-hover:pointer-events-auto z-20">
                          <button className="whitespace-nowrap bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg shadow-xl flex items-center space-x-1 hover:bg-black transition-colors">
                            <User className="w-3 h-3" />
                            <span>客户详情</span>
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-gray-700">{order.product}</span>
                        <span className="text-xs text-gray-400 mt-0.5">
                          {order.qty} {order.unit}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-black text-gray-800">¥{order.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full border font-bold text-xs ${getStatusStyle(order.status)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse"></span>
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1.5" />
                        {order.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="px-3 py-1.5 bg-gray-100 hover:bg-[#0F172A] hover:text-white rounded-lg font-bold text-xs transition-all">
                          详情
                        </button>
                        {userRole === "老板" && (
                          <button className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-300 space-y-3">
                      <Search className="w-12 h-12 opacity-20" />
                      <div className="flex flex-col items-center">
                        <p className="text-base font-bold text-gray-400">未找到相关订单</p>
                        <p className="text-sm text-gray-300">请尝试更换搜索关键词或筛选条件</p>
                      </div>
                      {searchTerm && (
                        <button 
                          onClick={() => setSearchTerm("")}
                          className="text-sm text-[#0F172A] font-bold hover:underline"
                        >
                          清除搜索内容
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-400 font-medium">
              显示 1 到 {filteredOrders.length} 条，共 {filteredOrders.length} 条记录
            </span>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, "...", 12].map((p, i) => (
                <button 
                  key={i}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                    p === 1 ? "bg-[#0F172A] text-white shadow-md" : "bg-white border border-gray-200 text-gray-500 hover:border-[#0F172A] hover:text-[#0F172A]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
