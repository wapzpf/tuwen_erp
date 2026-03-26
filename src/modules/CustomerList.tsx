import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal, 
  Phone, 
  Calendar,
  X,
  Check,
  Edit2,
  Trash2,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Customer {
  id: string;
  name: string;
  level: string;
  phone: string;
  totalRecharge: number;
  balance: number;
  totalSpent: number;
  lastOrder: string;
  status: "active" | "inactive";
}

const generateMockData = (level: string, count: number): Customer[] => {
  const baseNames = level === "钻石会员" ? ["恒太集团", "万科地产", "阿里巴巴", "腾讯科技", "百度搜索", "字节跳动", "美团点评", "京东集团", "华为技术", "小米科技", "网易游戏", "滴滴出行", "携程旅行", "顺丰速运", "中兴通讯"] :
                   level === "白金会员" ? ["晨光文具", "得力集团", "齐心集团", "广博股份", "真彩文具", "乐美文具", "白雪文具", "爱好文具", "金万年", "贝发集团", "派克笔", "英雄钢笔", "毕加索", "凌美", "施耐德"] :
                   ["张三工作室", "李四图文", "王五快印", "赵六设计", "孙七广告", "周八装饰", "吴九建材", "郑十餐饮", "陈十一贸易", "林十二物流", "黄十三电子", "周十四机械", "吴十五服装", "郑十六食品", "陈十七化工"];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `C${level === "钻石会员" ? "0" : level === "白金会员" ? "1" : "2"}${String(i + 1).padStart(2, '0')}`,
    name: baseNames[i % baseNames.length],
    level,
    phone: `13${Math.floor(Math.random() * 9)}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}****`,
    totalRecharge: Math.floor(Math.random() * 1000000),
    balance: Math.floor(Math.random() * 200000),
    totalSpent: Math.floor(Math.random() * 800000),
    lastOrder: `2026-03-${String(Math.floor(Math.random() * 25) + 1).padStart(2, '0')}`,
    status: Math.random() > 0.1 ? "active" : "inactive"
  }));
};

const INITIAL_CUSTOMERS: Record<string, Customer[]> = {
  "钻石会员": generateMockData("钻石会员", 25),
  "白金会员": generateMockData("白金会员", 18),
  "普通会员": generateMockData("普通会员", 40)
};

interface CustomerListProps {
  userRole: "老板" | "员工";
  level: string;
  onBack: () => void;
}

export default function CustomerList({ userRole, level, onBack }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS[level] || []);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    totalRecharge: 0,
    balance: 0
  });

  const itemsPerPage = 15;
  const currentItems = customers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExport = () => {
    const headers = ["ID", "名称", "等级", "电话", "累计充值", "当前余额", "累计消费", "最近下单", "状态"];
    const csvContent = [
      headers.join(","),
      ...customers.map(c => [
        c.id,
        c.name,
        c.level,
        c.phone,
        c.totalRecharge,
        c.balance,
        c.totalSpent,
        c.lastOrder,
        c.status === "active" ? "正常" : "锁定"
      ].join(","))
    ].join("\n");

    const blob = new Blob([`\ufeff${csvContent}`], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${level}_客户列表_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `C${Math.floor(Math.random() * 900) + 100}`;
    const customer: Customer = {
      id,
      name: newCustomer.name,
      level,
      phone: newCustomer.phone,
      totalRecharge: Number(newCustomer.totalRecharge),
      balance: Number(newCustomer.balance),
      totalSpent: 0,
      lastOrder: new Date().toISOString().split('T')[0],
      status: "active"
    };
    setCustomers([customer, ...customers]);
    setIsAddModalOpen(false);
    setNewCustomer({ name: "", phone: "", totalRecharge: 0, balance: 0 });
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setNewCustomer({
      name: customer.name,
      phone: customer.phone,
      totalRecharge: customer.totalRecharge,
      balance: customer.balance
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    
    setCustomers(customers.map(c => 
      c.id === selectedCustomer.id 
        ? { ...c, ...newCustomer, totalRecharge: Number(newCustomer.totalRecharge), balance: Number(newCustomer.balance) } 
        : c
    ));
    setIsEditModalOpen(false);
    setSelectedCustomer(null);
  };

  const handleDeleteClick = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedCustomer) return;
    setCustomers(customers.filter(c => c.id !== selectedCustomer.id));
    setIsDeleteModalOpen(false);
    setSelectedCustomer(null);
  };

  return (
    <div className="p-12 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <button 
              onClick={onBack}
              className="text-slate-400 hover:text-slate-900 font-bold transition-colors text-sm uppercase tracking-widest"
            >
              Customer Management
            </button>
            <span className="text-slate-200">/</span>
            <span className="text-slate-400 font-bold text-sm uppercase tracking-widest">{level}</span>
          </div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter flex items-center gap-4">
            <span>{level}详情</span>
            <span className="text-slate-200 font-light">/</span>
            <span className="text-2xl text-slate-400 font-medium tracking-normal">Profile Details</span>
          </h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleExport}
            className="flex items-center space-x-3 px-8 py-4 bg-white border border-slate-100 rounded-[24px] text-sm font-black text-slate-600 hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-95 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>导出数据</span>
          </button>
          <button 
            onClick={() => {
              setNewCustomer({ name: "", phone: "", totalRecharge: 0, balance: 0 });
              setIsAddModalOpen(true);
            }}
            className="flex items-center space-x-3 px-8 py-4 bg-slate-900 text-white rounded-[24px] text-sm font-black hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>新增客户</span>
          </button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-slate-100 rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.03)] overflow-hidden">
        {/* Filter Bar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
          <div className="relative flex-1 max-w-lg group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-slate-900 transition-colors" />
            <input 
              type="text" 
              placeholder="搜索客户名称、电话、ID..." 
              className="w-full pl-12 pr-6 py-3.5 bg-white border border-slate-100 focus:border-slate-900 rounded-2xl text-sm transition-all outline-none font-medium shadow-sm"
            />
          </div>
          <button className="flex items-center space-x-2.5 px-6 py-3.5 bg-white border border-slate-100 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-50 hover:border-slate-200 transition-all shadow-sm">
            <Filter className="w-4 h-4" />
            <span>高级筛选</span>
          </button>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="w-[28%] px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">客户基本信息 / Basic Info</th>
                <th className="w-[12%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">会员等级</th>
                <th className="w-[12%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] text-right">累计充值</th>
                <th className="w-[12%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] text-right">当前余额</th>
                <th className="w-[12%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] text-right">累计消费</th>
                <th className="w-[12%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">最近下单</th>
                <th className="w-[10%] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">状态</th>
                <th className="w-[100px] px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentItems.map((customer, idx) => (
                <motion.tr 
                  key={customer.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.01 }}
                  className="hover:bg-slate-50/50 transition-all group"
                >
                  <td className="px-8 py-6">
                    <div className="min-w-0">
                      <div className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">{customer.name}</div>
                      <div className="text-[11px] text-slate-400 font-medium flex items-center space-x-3 mt-1">
                        <span className="flex items-center shrink-0"><Phone className="w-3 h-3 mr-1.5 opacity-40" /> {customer.phone}</span>
                        <span className="bg-slate-50 px-1.5 py-0.5 rounded shrink-0">ID: {customer.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider whitespace-nowrap border ${
                      customer.level === "钻石会员" ? "bg-blue-50 text-blue-600 border-blue-100" :
                      customer.level === "白金会员" ? "bg-slate-100 text-slate-600 border-slate-200" :
                      "bg-emerald-50 text-emerald-600 border-emerald-100"
                    }`}>
                      {customer.level}
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right font-bold text-slate-700 text-sm">¥{customer.totalRecharge.toLocaleString()}</td>
                  <td className="px-6 py-6 text-right font-black text-blue-600 text-lg tracking-tight">¥{customer.balance.toLocaleString()}</td>
                  <td className="px-6 py-6 text-right font-medium text-slate-400 text-sm">¥{customer.totalSpent.toLocaleString()}</td>
                  <td className="px-6 py-6">
                    <div className="flex items-center text-xs text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5 mr-2 opacity-30" />
                      {customer.lastOrder}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-2 h-2 rounded-full ${customer.status === "active" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" : "bg-slate-300"}`}></div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${customer.status === "active" ? "text-emerald-600" : "text-slate-400"}`}>
                        {customer.status === "active" ? "Active" : "Locked"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <div className="flex items-center justify-center space-x-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button 
                        onClick={() => handleEdit(customer)}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="编辑"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      {userRole === "老板" && (
                        <button 
                          onClick={() => handleDeleteClick(customer)}
                          className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          title="删除"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <div className="group-hover:hidden flex justify-center">
                      <MoreHorizontal className="w-5 h-5 text-slate-200" />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        <div className="p-8 bg-slate-50/30 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.15em] mb-0.5">Records Overview</span>
            <span className="text-xs font-bold text-slate-400">
              Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, customers.length)} of {customers.length}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className={`px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${currentPage === 1 ? "text-slate-200 cursor-not-allowed" : "text-slate-600 hover:bg-slate-50 hover:border-slate-300 active:scale-95"}`}
            >
              Prev
            </button>
            <div className="flex items-center space-x-1.5">
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                    currentPage === page 
                      ? "bg-slate-900 text-white shadow-lg shadow-slate-200 scale-105" 
                      : "bg-white border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <span className="text-slate-200 font-black px-1">/</span>
              <button
                onClick={() => setCurrentPage(10)}
                className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                  currentPage === 10 
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200 scale-105" 
                    : "bg-white border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                }`}
              >
                10
              </button>
            </div>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(10, prev + 1))}
              disabled={currentPage === 10}
              className={`px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${currentPage === 10 ? "text-slate-200 cursor-not-allowed" : "text-slate-600 hover:bg-slate-50 hover:border-slate-300 active:scale-95"}`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {(isAddModalOpen || isEditModalOpen) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsAddModalOpen(false);
                setIsEditModalOpen(false);
              }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-xl bg-white rounded-[48px] shadow-2xl overflow-hidden"
            >
              <div className="p-12">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="text-3xl font-black text-slate-900">
                      {isEditModalOpen ? "编辑客户资料" : "新增客户档案"}
                    </h3>
                    <p className="text-slate-400 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Customer Profile Management</p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsAddModalOpen(false);
                      setIsEditModalOpen(false);
                    }}
                    className="w-12 h-12 bg-slate-50 hover:bg-slate-100 rounded-2xl flex items-center justify-center transition-all group"
                  >
                    <X className="w-6 h-6 text-slate-400 group-hover:text-slate-900 group-hover:rotate-90 transition-all" />
                  </button>
                </div>

                <form onSubmit={isEditModalOpen ? handleUpdateCustomer : handleAddCustomer} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">客户名称 / Name</label>
                      <input 
                        required
                        type="text" 
                        value={newCustomer.name}
                        onChange={e => setNewCustomer({...newCustomer, name: e.target.value})}
                        placeholder="请输入名称"
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white rounded-2xl outline-none transition-all font-black text-slate-900 placeholder:text-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">联系电话 / Phone</label>
                      <input 
                        required
                        type="tel" 
                        value={newCustomer.phone}
                        onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})}
                        placeholder="请输入电话"
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white rounded-2xl outline-none transition-all font-black text-slate-900 placeholder:text-slate-300"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">累计充值 / Recharge</label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-slate-300 text-lg">¥</span>
                        <input 
                          type="number" 
                          value={newCustomer.totalRecharge}
                          onChange={e => setNewCustomer({...newCustomer, totalRecharge: Number(e.target.value)})}
                          className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white rounded-2xl outline-none transition-all font-black text-slate-900"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">当前余额 / Balance</label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-slate-300 text-lg">¥</span>
                        <input 
                          type="number" 
                          value={newCustomer.balance}
                          onChange={e => setNewCustomer({...newCustomer, balance: Number(e.target.value)})}
                          className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white rounded-2xl outline-none transition-all font-black text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 flex space-x-4">
                    <button 
                      type="button"
                      onClick={() => {
                        setIsAddModalOpen(false);
                        setIsEditModalOpen(false);
                      }}
                      className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-2xl font-black text-xs hover:bg-slate-100 hover:text-slate-900 transition-all uppercase tracking-widest"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-[2] py-5 bg-slate-900 text-white rounded-2xl font-black text-xs shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center space-x-3 uppercase tracking-widest"
                    >
                      <Check className="w-5 h-5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDeleteModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-md bg-white rounded-[48px] shadow-2xl overflow-hidden"
            >
              <div className="p-12 text-center">
                <div className="w-24 h-24 bg-red-50 text-red-500 rounded-[32px] flex items-center justify-center mx-auto mb-8 rotate-12 group-hover:rotate-0 transition-transform">
                  <AlertCircle className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-3">确认删除？</h3>
                <p className="text-slate-400 font-medium mb-10 px-4">您确定要删除客户 <span className="font-black text-slate-900">"{selectedCustomer?.name}"</span> 吗？此操作将永久移除该档案。</p>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black text-xs hover:bg-slate-100 hover:text-slate-900 transition-all uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmDelete}
                    className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-black text-xs hover:bg-red-600 transition-all shadow-xl shadow-red-100 uppercase tracking-widest"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
