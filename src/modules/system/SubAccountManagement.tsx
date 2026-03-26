import React, { useState } from "react";
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreVertical, 
  Shield, 
  UserCheck, 
  Mail, 
  Phone, 
  Calendar, 
  ArrowLeft,
  Trash2,
  Edit3,
  Lock,
  CheckCircle2,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SubAccount {
  id: string;
  name: string;
  account: string;
  role: "老板" | "店长" | "员工";
  status: "active" | "disabled";
  lastLogin: string;
  email: string;
  phone: string;
}

interface SubAccountManagementProps {
  onBack?: () => void;
}

export default function SubAccountManagement({ onBack }: SubAccountManagementProps) {
  const [accounts, setAccounts] = useState<SubAccount[]>([
    { id: "1", name: "张店长", account: "manager_zhang", role: "店长", status: "active", lastLogin: "2026-03-25 14:30", email: "zhang@erp.com", phone: "13800138001" },
    { id: "2", name: "李员工", account: "staff_li", role: "员工", status: "active", lastLogin: "2026-03-25 09:15", email: "li@erp.com", phone: "13800138002" },
    { id: "3", name: "王员工", account: "staff_wang", role: "员工", status: "disabled", lastLogin: "2026-03-20 18:45", email: "wang@erp.com", phone: "13800138003" },
    { id: "4", name: "赵店长", account: "manager_zhao", role: "店长", status: "active", lastLogin: "2026-03-24 11:20", email: "zhao@erp.com", phone: "13800138004" },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNewRole, setSelectedNewRole] = useState<string>("员工");
  const [newAccountData, setNewAccountData] = useState({
    name: "",
    phone: "",
    account: "",
    password: ""
  });

  const handleAddAccount = () => {
    if (!newAccountData.name || !newAccountData.account || !selectedNewRole) return;
    
    const newAccount: SubAccount = {
      id: (accounts.length + 1).toString(),
      name: newAccountData.name,
      account: newAccountData.account,
      role: selectedNewRole as any,
      status: "active",
      lastLogin: "从未登录",
      email: `${newAccountData.account}@erp.com`,
      phone: newAccountData.phone
    };
    
    setAccounts([newAccount, ...accounts]);
    setIsAddModalOpen(false);
    setNewAccountData({ name: "", phone: "", account: "", password: "" });
    setSelectedNewRole("员工");
  };

  const filteredAccounts = accounts.filter(acc => 
    acc.name.includes(searchTerm) || acc.account.includes(searchTerm)
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {onBack && (
            <button 
              onClick={onBack}
              className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-200 transition-all shadow-sm group"
            >
              <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black text-slate-900">子账号管理</h2>
            <p className="text-slate-400 font-medium mt-1">开通并管理员工子账号，分配不同的岗位权限</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center space-x-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
        >
          <UserPlus className="w-5 h-5" />
          <span>开通新账号</span>
        </button>
      </div>

      {/* Stats & Search */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-3 flex items-center bg-white rounded-2xl border border-slate-100 px-6 py-4 shadow-sm">
          <Search className="w-5 h-5 text-slate-300 mr-4" />
          <input 
            type="text" 
            placeholder="搜索姓名、账号或手机号..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm font-bold text-slate-900 placeholder:text-slate-300"
          />
        </div>
        <div className="bg-blue-50 rounded-2xl px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">账号总数</span>
            <span className="text-2xl font-black text-blue-600">{accounts.length}</span>
          </div>
          <Users className="w-8 h-8 text-blue-200" />
        </div>
      </div>

      {/* Account List */}
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-50">
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">员工信息</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">登录账号</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">所属角色</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">账号状态</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">最后登录</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-300 uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredAccounts.map((acc) => (
              <tr key={acc.id} className="group hover:bg-slate-50/50 transition-colors border-b border-slate-50 last:border-none">
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${
                      acc.role === "店长" ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-600"
                    }`}>
                      {acc.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-slate-900">{acc.name}</span>
                      <span className="text-xs text-slate-400 font-medium">{acc.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-bold text-slate-600">{acc.account}</span>
                </td>
                <td className="px-8 py-6">
                  <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold ${
                    acc.role === "店长" ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-600"
                  }`}>
                    {acc.role === "店长" ? <Shield className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                    <span>{acc.role}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    acc.status === "active" ? "bg-green-50 text-green-600" : "bg-slate-900 text-white"
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${acc.status === "active" ? "bg-green-500" : "bg-white"}`} />
                    <span>{acc.status === "active" ? "正常" : "禁用"}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Calendar className="w-3 h-3" />
                    <span className="text-xs font-medium">{acc.lastLogin}</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Account Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-10">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h3 className="text-3xl font-black text-slate-900">开通新账号</h3>
                    <p className="text-slate-400 font-medium mt-1">请填写员工基本信息并分配角色</p>
                  </div>
                  <button 
                    onClick={() => setIsAddModalOpen(false)}
                    className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:text-slate-900 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">员工姓名</label>
                      <div className="bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 focus-within:border-slate-900 transition-colors">
                        <input 
                          type="text" 
                          placeholder="请输入姓名" 
                          value={newAccountData.name}
                          onChange={(e) => setNewAccountData({ ...newAccountData, name: e.target.value })}
                          className="w-full bg-transparent outline-none text-sm font-bold text-slate-900" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">手机号码</label>
                      <div className="bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 focus-within:border-slate-900 transition-colors">
                        <input 
                          type="text" 
                          placeholder="请输入手机号" 
                          value={newAccountData.phone}
                          onChange={(e) => setNewAccountData({ ...newAccountData, phone: e.target.value })}
                          className="w-full bg-transparent outline-none text-sm font-bold text-slate-900" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">登录账号</label>
                    <div className="bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 focus-within:border-slate-900 transition-colors">
                      <input 
                        type="text" 
                        placeholder="建议使用拼音或英文" 
                        value={newAccountData.account}
                        onChange={(e) => setNewAccountData({ ...newAccountData, account: e.target.value })}
                        className="w-full bg-transparent outline-none text-sm font-bold text-slate-900" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">初始密码</label>
                    <div className="bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 focus-within:border-slate-900 transition-colors">
                      <input 
                        type="password" 
                        placeholder="请输入登录密码" 
                        value={newAccountData.password}
                        onChange={(e) => setNewAccountData({ ...newAccountData, password: e.target.value })}
                        className="w-full bg-transparent outline-none text-sm font-bold text-slate-900" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">分配角色</label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "店长", icon: <Shield className="w-4 h-4" />, desc: "管理门店业务" },
                        { name: "员工", icon: <UserCheck className="w-4 h-4" />, desc: "日常开单操作" }
                      ].map((role) => (
                        <button 
                          key={role.name}
                          onClick={() => setSelectedNewRole(role.name)}
                          className={`p-5 rounded-2xl border transition-all text-left group ${
                            selectedNewRole === role.name 
                              ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200" 
                              : "bg-slate-50 border-slate-100 hover:bg-white hover:border-slate-900"
                          }`}
                        >
                          <div className="flex items-center space-x-3 mb-2">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-sm transition-colors ${
                              selectedNewRole === role.name ? "bg-white/10 text-white" : "bg-white text-slate-400 group-hover:text-slate-900"
                            }`}>
                              {role.icon}
                            </div>
                            <span className={`font-black ${selectedNewRole === role.name ? "text-white" : "text-slate-900"}`}>{role.name}</span>
                          </div>
                          <p className={`text-[10px] font-bold uppercase tracking-widest ${
                            selectedNewRole === role.name ? "text-white/50" : "text-slate-400"
                          }`}>{role.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex items-center space-x-4">
                  <button 
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 px-8 py-4 rounded-2xl border border-slate-100 text-slate-400 font-black text-sm hover:bg-slate-50 transition-all"
                  >
                    取消
                  </button>
                  <button 
                    onClick={handleAddAccount}
                    className="flex-[2] px-8 py-4 rounded-2xl bg-slate-900 text-white font-black text-sm shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95"
                  >
                    确认开通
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
