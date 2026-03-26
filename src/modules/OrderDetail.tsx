import React from "react";
import { 
  ArrowLeft, 
  Printer, 
  Share2, 
  Download, 
  MoreHorizontal,
  Package,
  User,
  Clock,
  CreditCard,
  CheckCircle2,
  Truck,
  FileText,
  AlertCircle,
  ChevronRight
} from "lucide-react";
import { motion } from "motion/react";

interface OrderDetailProps {
  orderId: string;
  onBack: () => void;
}

export default function OrderDetail({ orderId, onBack }: OrderDetailProps) {
  // In a real app, we'd fetch order details by ID
  const order = {
    orderNo: "ORD20260325001",
    customer: "上海华联印刷有限公司",
    customerType: "会员客户",
    contact: "张经理",
    phone: "138****8888",
    address: "上海市普陀区真北路958号天地科技广场",
    product: "A4画册-100P",
    specs: "封面250g铜版纸/覆哑膜，内文157g铜版纸，无线胶装",
    qty: 500,
    unit: "本",
    price: 25.00,
    amount: 12500,
    paid: 5000,
    balance: 7500,
    status: "processing",
    date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')} 09:30`,
    timeline: [
      { time: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')} 09:30`, event: "订单已创建", desc: "操作员：Admin", status: "completed" },
      { time: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')} 10:15`, event: "支付确认", desc: "预付款 ¥5,000.00 已到账", status: "completed" },
      { time: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')} 11:00`, event: "进入生产", desc: "生产车间：印刷一组", status: "current" },
      { time: "-", event: "质检完成", desc: "等待质检确认", status: "pending" },
      { time: "-", event: "待发货", desc: "等待物流调度", status: "pending" },
    ]
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-black text-gray-800">订单详情</h2>
              <span className="text-sm font-bold text-gray-400">#{order.orderNo}</span>
            </div>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="text-xs text-gray-400">下单时间：{order.date}</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span className="text-xs text-blue-600 font-bold">生产中</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
            <Printer className="w-4 h-4" />
            <span>打印单据</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-[#0F172A] text-white rounded-xl text-sm font-bold shadow-lg shadow-red-100 hover:bg-red-700 transition-all active:scale-95">
            <CheckCircle2 className="w-4 h-4" />
            <span>确认完成</span>
          </button>
          <div className="w-px h-6 bg-gray-200 mx-2"></div>
          <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
          {/* Left Column: Main Info */}
          <div className="col-span-2 space-y-6">
            {/* Status Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
              <div className="relative z-10">
                <div className="flex items-center space-x-2 opacity-80 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-bold uppercase tracking-widest">当前状态</span>
                </div>
                <h3 className="text-4xl font-black mb-4">正在进行印刷生产...</h3>
                <div className="flex items-center space-x-6">
                  <div className="flex flex-col">
                    <span className="text-xs opacity-60 uppercase font-bold tracking-tighter">预计交付时间</span>
                    <span className="text-base font-bold">2026-03-27 18:00</span>
                  </div>
                  <div className="w-px h-8 bg-white/20"></div>
                  <div className="flex flex-col">
                    <span className="text-xs opacity-60 uppercase font-bold tracking-tighter">生产进度</span>
                    <span className="text-base font-bold">45%</span>
                  </div>
                </div>
              </div>
              <Package className="absolute -right-8 -bottom-8 w-48 h-48 opacity-10 rotate-12" />
            </div>

            {/* Product Details */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
                <h4 className="font-black text-gray-800 flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-[#0F172A]" />
                  <span>产品明细</span>
                </h4>
                <span className="text-xs font-bold text-gray-400">标准生产单</span>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">产品名称</label>
                      <p className="text-base font-bold text-gray-800">{order.product}</p>
                    </div>
                    <div>
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">规格参数</label>
                      <p className="text-sm text-gray-600 leading-relaxed">{order.specs}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">数量</label>
                      <p className="text-base font-bold text-gray-800">{order.qty} {order.unit}</p>
                    </div>
                    <div>
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">单价</label>
                      <p className="text-base font-bold text-gray-800">¥{order.price.toFixed(2)}</p>
                    </div>
                    <div>
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">总金额</label>
                      <p className="text-xl font-black text-[#0F172A]">¥{order.amount.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Info */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50">
                <h4 className="font-black text-gray-800 flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-green-600" />
                  <span>财务信息</span>
                </h4>
              </div>
              <div className="p-6 grid grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <span className="text-xs font-bold text-gray-400 block mb-1">应收金额</span>
                  <span className="text-xl font-black text-gray-800">¥{order.amount.toLocaleString()}</span>
                </div>
                <div className="bg-green-50 rounded-2xl p-4">
                  <span className="text-xs font-bold text-green-600 block mb-1">已收金额</span>
                  <span className="text-xl font-black text-green-700">¥{order.paid.toLocaleString()}</span>
                </div>
                <div className="bg-red-50 rounded-2xl p-4 border border-red-100">
                  <span className="text-xs font-bold text-red-600 block mb-1">待收余款</span>
                  <span className="text-xl font-black text-red-700">¥{order.balance.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer & Timeline */}
          <div className="space-y-6">
            {/* Customer Info */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50">
                <h4 className="font-black text-gray-800 flex items-center space-x-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>客户信息</span>
                </h4>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black">
                    {order.customer.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 text-base">{order.customer}</h5>
                    <span className="text-xs font-bold px-1.5 py-0.5 bg-amber-50 text-amber-600 rounded-md border border-amber-100">
                      {order.customerType}
                    </span>
                  </div>
                </div>
                <div className="h-px bg-gray-50"></div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">联系人</span>
                    <span className="font-bold text-gray-700">{order.contact}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">联系电话</span>
                    <span className="font-bold text-gray-700">{order.phone}</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">收货地址</span>
                    <span className="text-sm text-gray-600 leading-relaxed">{order.address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-50">
                <h4 className="font-black text-gray-800 flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span>订单日志</span>
                </h4>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  {order.timeline.map((item, idx) => (
                    <div key={idx} className="flex space-x-4 relative">
                      {idx !== order.timeline.length - 1 && (
                        <div className="absolute left-2 top-5 bottom-0 w-0.5 bg-gray-100"></div>
                      )}
                      <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 z-10 ${
                        item.status === "completed" ? "bg-green-500 border-green-200" :
                        item.status === "current" ? "bg-blue-500 border-blue-200 animate-pulse" :
                        "bg-white border-gray-200"
                      }`}></div>
                      <div className="flex-1 pb-2">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={`text-sm font-bold ${item.status === "pending" ? "text-gray-400" : "text-gray-800"}`}>
                            {item.event}
                          </span>
                          <span className="text-[11px] text-gray-400">{item.time}</span>
                        </div>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
