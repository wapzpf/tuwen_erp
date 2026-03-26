import React, { useState } from "react";
import { Shield, UserCheck, Users, Lock, CheckCircle2, AlertCircle, Trash2, Plus, Search, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

const ALL_PERMISSIONS = [
  { id: "workbench", name: "工作台", category: "模块访问" },
  { id: "orders", name: "订单管理", category: "模块访问" },
  { id: "customers", name: "客户管理", category: "模块访问" },
  { id: "hr", name: "人事管理", category: "模块访问" },
  { id: "system", name: "系统管理", category: "模块访问" },
  { id: "order_create", name: "快速开单", category: "操作权限" },
  { id: "order_edit", name: "编辑订单", category: "操作权限" },
  { id: "order_delete", name: "删除订单", category: "操作权限" },
  { id: "customer_delete", name: "删除客户", category: "操作权限" },
  { id: "hr_delete", name: "删除员工", category: "操作权限" },
  { id: "system_config", name: "修改系统配置", category: "操作权限" },
];

interface PermissionManagementProps {
  onBack?: () => void;
}

export default function PermissionManagement({ onBack }: PermissionManagementProps) {
  const [roles, setRoles] = useState<Role[]>([
    { id: "1", name: "老板", description: "拥有系统所有权限，可进行任何操作", permissions: ALL_PERMISSIONS.map(p => p.id), userCount: 1 },
    { id: "2", name: "店长", description: "负责门店日常管理，除系统核心配置外拥有大部分权限", permissions: ["workbench", "orders", "customers", "hr", "order_create", "order_edit", "order_delete", "customer_delete"], userCount: 2 },
    { id: "3", name: "员工", description: "仅限日常业务操作，如开单、查看会员，禁止删除任何数据", permissions: ["workbench", "orders", "customers", "order_create"], userCount: 12 },
  ]);

  const [selectedRoleId, setSelectedRoleId] = useState<string>("3");
  const selectedRole = roles.find(r => r.id === selectedRoleId);

  const togglePermission = (permissionId: string) => {
    if (selectedRole?.name === "老板") return; // Boss permissions are immutable

    setRoles(roles.map(role => {
      if (role.id === selectedRoleId) {
        const newPermissions = role.permissions.includes(permissionId)
          ? role.permissions.filter(p => p !== permissionId)
          : [...role.permissions, permissionId];
        return { ...role, permissions: newPermissions };
      }
      return role;
    }));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-12 flex items-center space-x-6">
        {onBack && (
          <button 
            onClick={onBack}
            className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-200 transition-all shadow-sm group"
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>
        )}
        <div>
          <h2 className="text-3xl font-black text-slate-900">权限管理</h2>
          <p className="text-slate-400 font-medium mt-1">定义系统角色及其对应的功能访问与操作权限</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Role List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">角色列表</h3>
            <button className="text-blue-600 hover:text-blue-700 font-bold text-xs flex items-center space-x-1">
              <Plus className="w-3 h-3" />
              <span>新增角色</span>
            </button>
          </div>
          
          {roles.map((role) => (
            <div 
              key={role.id}
              onClick={() => setSelectedRoleId(role.id)}
              className={`p-6 rounded-[32px] border transition-all cursor-pointer relative group ${
                selectedRoleId === role.id 
                  ? "bg-white border-slate-900 shadow-xl shadow-slate-200 ring-1 ring-slate-900" 
                  : "bg-white border-slate-100 hover:border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  role.name === "老板" ? "bg-slate-900 text-white" :
                  role.name === "店长" ? "bg-blue-50 text-blue-600" :
                  "bg-slate-50 text-slate-600"
                }`}>
                  {role.name === "老板" ? <Shield className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{role.userCount} 人</span>
              </div>
              <h4 className="font-black text-slate-900 text-lg">{role.name}</h4>
              <p className="text-xs text-slate-400 font-medium mt-1 line-clamp-2">{role.description}</p>
              
              {selectedRoleId === role.id && (
                <div className="absolute right-6 top-1/2 -translate-y-1/2">
                  <CheckCircle2 className="w-6 h-6 text-slate-900" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Permission Grid */}
        <div className="lg:col-span-8 bg-white rounded-[40px] border border-slate-100 shadow-sm p-10">
          {selectedRole ? (
            <>
              <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-50">
                <div>
                  <div className="flex items-center space-x-3">
                    <h3 className="text-2xl font-black text-slate-900">{selectedRole.name} 权限配置</h3>
                    {selectedRole.name === "老板" && (
                      <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">系统最高权限</span>
                    )}
                  </div>
                  <p className="text-slate-400 font-medium mt-1">勾选以分配或取消该角色的功能权限</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="px-6 py-2.5 rounded-xl border border-slate-100 text-slate-400 text-sm font-bold hover:bg-slate-50 transition-all">重置</button>
                  <button className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95">保存配置</button>
                </div>
              </div>

              <div className="space-y-10">
                {["模块访问", "操作权限"].map((category) => (
                  <div key={category}>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                      <span>{category}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {ALL_PERMISSIONS.filter(p => p.category === category).map((permission) => {
                        const isChecked = selectedRole.permissions.includes(permission.id);
                        const isRestricted = selectedRole.name === "老板";
                        const isDeleteAction = permission.id.includes("delete");

                        return (
                          <div 
                            key={permission.id}
                            onClick={() => togglePermission(permission.id)}
                            className={`p-5 rounded-2xl border transition-all flex items-center justify-between group ${
                              isRestricted ? "cursor-not-allowed opacity-80" : "cursor-pointer"
                            } ${
                              isChecked 
                                ? "bg-slate-900 border-slate-900 text-white" 
                                : "bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-600"
                            }`}
                          >
                            <div className="flex items-center space-x-4">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                                isChecked ? "bg-white/10" : "bg-white"
                              }`}>
                                {isDeleteAction ? <Trash2 className={`w-5 h-5 ${isChecked ? "text-white" : "text-slate-900"}`} /> : <Lock className={`w-5 h-5 ${isChecked ? "text-white" : "text-slate-400"}`} />}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-black text-sm">{permission.name}</span>
                                <span className={`text-[10px] font-bold uppercase tracking-widest ${isChecked ? "text-white/50" : "text-slate-400"}`}>
                                  {isDeleteAction ? "敏感操作" : "常规功能"}
                                </span>
                              </div>
                            </div>
                            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                              isChecked ? "bg-white border-white text-slate-900" : "bg-white border-slate-200 text-transparent"
                            }`}>
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedRole.name === "员工" && (
                <div className="mt-12 p-6 bg-orange-50 rounded-[32px] border border-orange-100 flex items-start space-x-4">
                  <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-black text-orange-900">员工权限限制说明</h5>
                    <p className="text-sm text-orange-700/70 font-medium mt-1">
                      根据您的要求，员工角色已默认禁止所有“删除”操作。即使在权限配置中勾选，系统底层也会拦截员工发起的删除请求，以确保数据安全。
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-200 space-y-6">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
                <Users className="w-12 h-12 opacity-20" />
              </div>
              <p className="font-bold">请在左侧选择一个角色进行配置</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
