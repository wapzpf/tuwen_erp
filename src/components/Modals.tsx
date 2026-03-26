import React from "react";
import { X, Wallet, CreditCard, CheckCircle2, UserCheck, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName: string;
}

export function TopUpModal({ isOpen, onClose, customerName }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="bg-[#0F172A] p-4 text-white flex items-center justify-between">
          <h3 className="font-bold flex items-center space-x-2">
            <Wallet className="w-5 h-5" />
            <span>客户储值</span>
          </h3>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 p-3 rounded border border-gray-100">
            <div className="text-xs text-gray-400">当前客户</div>
            <div className="text-lg font-bold text-gray-800">{customerName || "未选择客户"}</div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500">储值金额</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400 font-bold">¥</span>
              <input 
                type="number" 
                placeholder="0.00" 
                className="w-full border border-gray-300 rounded-lg pl-8 pr-4 py-2.5 text-xl font-bold outline-none focus:border-[#0F172A] focus:ring-1 focus:ring-red-100"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[100, 500, 1000, 2000, 5000, 10000].map(amount => (
              <button key={amount} className="border border-gray-200 py-2 rounded text-xs font-bold hover:border-[#0F172A] hover:text-[#0F172A] hover:bg-red-50 transition-all">
                ¥{amount}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500">支付方式</label>
            <div className="grid grid-cols-2 gap-2">
              <button className="border-2 border-[#0F172A] bg-red-50 p-3 rounded-lg flex flex-col items-center space-y-1">
                <CheckCircle2 className="w-4 h-4 text-[#0F172A]" />
                <span className="text-xs font-bold">微信支付</span>
              </button>
              <button className="border-2 border-gray-100 p-3 rounded-lg flex flex-col items-center space-y-1 hover:border-blue-500 hover:bg-blue-50 transition-all">
                <div className="w-4 h-4" />
                <span className="text-xs font-bold">支付宝</span>
              </button>
            </div>
          </div>
          <button className="w-full bg-[#0F172A] text-white py-3 rounded-lg font-bold shadow-lg hover:bg-red-700 active:scale-[0.98] transition-all">
            确认充值
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function MemberCardModal({ isOpen, onClose, customerName }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="bg-orange-500 p-4 text-white flex items-center justify-between">
          <h3 className="font-bold flex items-center space-x-2">
            <CreditCard className="w-5 h-5" />
            <span>销售会员卡</span>
          </h3>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="relative h-48 w-full bg-gradient-to-br from-orange-400 to-slate-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="flex justify-between items-start relative z-10">
              <div className="text-lg font-bold italic tracking-widest">VIP GOLD</div>
              <CreditCard className="w-8 h-8 opacity-50" />
            </div>
            <div className="mt-12 relative z-10">
              <div className="text-[10px] opacity-70 uppercase tracking-widest">Card Holder</div>
              <div className="text-xl font-bold tracking-wider uppercase">{customerName || "NEW CUSTOMER"}</div>
            </div>
            <div className="mt-4 flex justify-between items-end relative z-10">
              <div className="font-mono text-sm tracking-widest">**** **** **** 8888</div>
              <div className="text-[10px] opacity-70">EXP: 09/28</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500">选择卡种</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-orange-500">
                <option>黄金会员卡 (¥99/年 - 享9折优惠)</option>
                <option>铂金会员卡 (¥299/年 - 享8折优惠)</option>
                <option>钻石至尊卡 (¥999/终身 - 享7折优惠)</option>
              </select>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
              <div className="text-xs font-bold text-orange-600 mb-2">会员权益:</div>
              <ul className="text-[10px] text-orange-700 space-y-1 list-disc list-inside">
                <li>全场商品享受 90% 折扣</li>
                <li>每月免费彩色打印 10 张</li>
                <li>优先排产，加急不收加急费</li>
                <li>专属客服一对一服务</li>
              </ul>
            </div>
            <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold shadow-lg hover:bg-orange-600 active:scale-[0.98] transition-all">
              立即开通
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (account: string, role: "boss" | "employee") => void;
}

export function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [account, setAccount] = React.useState("张鹏飞001");
  const [password, setPassword] = React.useState("••••••••");
  const [role, setRole] = React.useState<"boss" | "employee">("boss");

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-blue-50 cursor-default"
      >
        <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-xl">
              <UserCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight">系统登录</h3>
              <p className="text-blue-200/60 text-xs font-bold mt-1 uppercase tracking-widest">ERP Management System</p>
            </div>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }} 
            className="absolute top-6 right-6 hover:bg-white/10 p-2 rounded-xl transition-colors text-white/60 hover:text-white z-20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">账号</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-slate-900 transition-colors" />
                <input 
                  type="text" 
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  placeholder="请输入您的账号" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">密码</label>
              <div className="relative group">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-slate-900 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入您的密码" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">身份选择</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setRole("boss")}
                  className={`py-3 rounded-2xl text-xs font-black transition-all border-2 ${
                    role === "boss" 
                      ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200" 
                      : "bg-slate-50 text-slate-400 border-transparent hover:border-slate-200"
                  }`}
                >
                  老板 (Boss)
                </button>
                <button 
                  onClick={() => setRole("employee")}
                  className={`py-3 rounded-2xl text-xs font-black transition-all border-2 ${
                    role === "employee" 
                      ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200" 
                      : "bg-slate-50 text-slate-400 border-transparent hover:border-slate-200"
                  }`}
                >
                  员工 (Staff)
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center space-x-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-200 text-slate-900 focus:ring-slate-900/5" defaultChecked />
              <span className="text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors">记住我</span>
            </label>
            <button className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">忘记密码?</button>
          </div>

          <button 
            onClick={() => onLogin(account, role)}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-slate-200 hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>立即登录</span>
          </button>

          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
              Secure Authentication Protocol v2.4
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
