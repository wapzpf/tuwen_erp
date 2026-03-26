import React, { useState } from "react";
import { Save, Building2, MapPin, Phone, Globe, Mail, CreditCard, Clock, CheckCircle2, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface BasicSettingsProps {
  onBack?: () => void;
}

export default function BasicSettings({ onBack }: BasicSettingsProps) {
  const [settings, setSettings] = useState({
    companyName: "旗舰广告图文中心",
    address: "上海市浦东新区张江高科技园区",
    phone: "021-88888888",
    website: "www.flagship-print.com",
    email: "contact@flagship-print.com",
    taxId: "91310115MA1KXXXXXX",
    businessHours: "09:00 - 21:00",
    orderPrefix: "ORD-",
    autoBackup: true
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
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
            <h2 className="text-3xl font-black text-slate-900">基础设置</h2>
            <p className="text-slate-400 font-medium mt-1">配置公司基本信息、网点及系统全局参数</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center space-x-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
        >
          {saved ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Save className="w-5 h-5" />}
          <span>{saved ? "设置已保存" : "保存设置"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Company Info */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2 mb-4">
            <Building2 className="w-5 h-5 text-blue-500" />
            <span>公司信息</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">公司名称</label>
              <input 
                type="text" 
                value={settings.companyName}
                onChange={(e) => setSettings({...settings, companyName: e.target.value})}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">公司地址</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input 
                  type="text" 
                  value={settings.address}
                  onChange={(e) => setSettings({...settings, address: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">联系电话</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input 
                    type="text" 
                    value={settings.phone}
                    onChange={(e) => setSettings({...settings, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">官方邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input 
                    type="text" 
                    value={settings.email}
                    onChange={(e) => setSettings({...settings, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Parameters */}
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2 mb-4">
            <CreditCard className="w-5 h-5 text-orange-500" />
            <span>业务参数</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">纳税人识别号</label>
              <input 
                type="text" 
                value={settings.taxId}
                onChange={(e) => setSettings({...settings, taxId: e.target.value})}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">营业时间</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input 
                  type="text" 
                  value={settings.businessHours}
                  onChange={(e) => setSettings({...settings, businessHours: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">订单编号前缀</label>
              <input 
                type="text" 
                value={settings.orderPrefix}
                onChange={(e) => setSettings({...settings, orderPrefix: e.target.value})}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-bold text-slate-900 outline-none focus:bg-white focus:border-slate-900 transition-all"
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex flex-col">
                <span className="text-sm font-black text-slate-900">自动数据备份</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">每日凌晨 02:00 执行</span>
              </div>
              <button 
                onClick={() => setSettings({...settings, autoBackup: !settings.autoBackup})}
                className={`w-12 h-6 rounded-full transition-all relative ${settings.autoBackup ? "bg-green-500" : "bg-slate-300"}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.autoBackup ? "left-7" : "left-1"}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
