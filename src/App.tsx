import React, { useState, useEffect, useRef } from "react";
import { 
  Search, 
  Bell, 
  HelpCircle, 
  User, 
  Settings, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ChevronDown, 
  Users,
  BarChart3,
  LayoutGrid,
  Monitor,
  Truck,
  Zap,
  ExternalLink,
  X,
  Printer,
  Package,
  Database,
  Download,
  ClipboardCheck,
  Tags,
  FileText,
  UserCheck,
  Wallet,
  PieChart,
  Users2,
  Settings2,
  Clock,
  AlertCircle,
  RefreshCcw,
  CheckCircle2,
  Award,
  Crown,
  Target,
  Ban,
  UserPlus,
  BookOpen,
  Lock,
  GitBranch,
  Activity,
  Star,
  Layout,
  ArrowRight,
  CheckSquare,
  Square
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Toaster, toast } from "sonner";

// --- Modules ---
import QuickOrder from "./modules/QuickOrder";
import Outsourcing from "./modules/Outsourcing";
import DeliveryNote from "./modules/DeliveryNote";
import Performance from "./modules/Performance";
import Supplier from "./modules/Supplier";
import OrderList from "./modules/OrderList";
import OrderDetail from "./modules/OrderDetail";
import CustomerList from "./modules/CustomerList";
import BasicSettings from "./modules/system/BasicSettings";
import PermissionManagement from "./modules/system/PermissionManagement";
import PrintTemplates from "./modules/system/PrintTemplates";
import SubAccountManagement from "./modules/system/SubAccountManagement";
import { TopUpModal, MemberCardModal, LoginModal } from "./components/Modals";

// --- Types ---
enum Module {
  WORKBENCH = "工作台",
  QUICK_ORDER = "快速开单",
  OUTSOURCING = "外协接单",
  DELIVERY = "送货单",
  PERFORMANCE = "我的绩效",
  SUPPLIER = "供应商",
  ORDERS = "订单",
  ORDER_DETAIL = "订单详情",
  CUSTOMERS = "客户",
  HR = "人事",
  SYSTEM = "系统"
}

// --- Nav Data ---
const NAV_ITEMS = [
  {
    name: "工作台",
    module: Module.WORKBENCH,
    icon: <Layout className="w-6 h-6" />,
    subItems: [
      { name: "快速开单", module: Module.QUICK_ORDER, icon: <Zap className="w-5 h-5" />, color: "blue", desc: "快速录入新订单" },
      { name: "外协接单", module: Module.OUTSOURCING, icon: <ExternalLink className="w-5 h-5" />, color: "green", desc: "处理外协加工订单" },
      { name: "送货单", module: Module.DELIVERY, icon: <Truck className="w-5 h-5" />, color: "red", desc: "生成并打印送货单" },
      { name: "我的绩效", module: Module.PERFORMANCE, icon: <BarChart3 className="w-5 h-5" />, color: "indigo", desc: "查看个人业绩统计" },
      { name: "供应商", module: Module.SUPPLIER, icon: <Users className="w-5 h-5" />, color: "gray", desc: "管理外部供应商信息" },
    ]
  },
  {
    name: "订单",
    module: Module.ORDERS,
    icon: <FileText className="w-6 h-6" />,
    subItems: [
      { name: "全部订单", module: Module.ORDERS, icon: <LayoutGrid className="w-5 h-5" />, color: "blue", desc: "查看系统内所有历史订单", info: "1,280 笔" }
    ]
  },
  {
    name: "客户",
    module: Module.CUSTOMERS,
    icon: <UserCheck className="w-6 h-6" />,
    subItems: [
      { name: "钻石会员", icon: <Star className="w-5 h-5" />, color: "blue", desc: "核心大客户，享受最高折扣", info: "15 家" },
      { name: "白金会员", icon: <Award className="w-5 h-5" />, color: "gray", desc: "长期合作客户，优先排产", info: "42 家" },
      { name: "普通会员", icon: <User className="w-5 h-5" />, color: "green", desc: "散客及零星合作客户", info: "560 家" }
    ]
  },
  {
    name: "人事",
    module: Module.HR,
    icon: <Users2 className="w-6 h-6" />,
    subItems: [
      { name: "员工档案", icon: <FileText className="w-5 h-5" />, color: "blue", desc: "员工基本信息及合同管理", info: "24 人在职" },
      { name: "考勤管理", icon: <Clock className="w-5 h-5" />, color: "orange", desc: "打卡记录及请假审批", info: "今日 2 人请假" },
      { name: "薪资管理", icon: <Wallet className="w-5 h-5" />, color: "green", desc: "月度工资核算及发放", info: "已核算" },
      { name: "绩效考核", icon: <BarChart3 className="w-5 h-5" />, color: "purple", desc: "KPI设定及评分管理", info: "Q1考核中" },
      { name: "招聘管理", icon: <UserPlus className="w-5 h-5" />, color: "red", desc: "职位发布及简历筛选", info: "3 个热招" },
      { name: "培训记录", icon: <BookOpen className="w-5 h-5" />, color: "gray", desc: "员工技能培训及记录", info: "5 条记录" }
    ]
  },
  {
    name: "系统",
    module: Module.SYSTEM,
    icon: <Settings2 className="w-6 h-6" />,
    subItems: [
      { name: "基础设置", icon: <Settings className="w-5 h-5" />, color: "gray", desc: "公司信息、网点及参数配置", info: "已配置" },
      { name: "权限管理", icon: <Lock className="w-5 h-5" />, color: "red", desc: "角色定义及功能权限分配", info: "5 个角色" },
      { name: "子账号管理", icon: <Users className="w-5 h-5" />, color: "blue", desc: "开通并管理员工子账号权限", info: "15 个账号" },
      { name: "打印模板", icon: <Printer className="w-5 h-5" />, color: "orange", desc: "送货单、标签等打印样式", info: "12 个模板" }
    ]
  }
];

// --- Types ---
interface CartItem {
  id: string;
  name: string;
  specs: string;
  qty: number;
  unit: string;
  price: number;
  total: number;
}

interface RecentOrder {
  id: string;
  fullId: string;
  date: string;
  name: string;
  amount: string;
  status: { label: string; color: string };
}

export default function App() {
  const [userRole, setUserRole] = useState<"老板" | "员工">("老板");
  const [activeModule, setActiveModule] = useState<Module>(Module.WORKBENCH);
  const [activeSubModule, setActiveSubModule] = useState<string | null>("快速开单");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [isMemberCardOpen, setIsMemberCardOpen] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userAccount, setUserAccount] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("print_shop_cart");
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
      }
    }
    return [
      { id: "1", name: "彩色打印-A4", specs: "80g复印纸/单面", qty: 10, unit: "张", price: 1.5, total: 15.0 },
      { id: "2", name: "写真喷绘-背胶", specs: "120g/高光", qty: 2.5, unit: "平米", price: 25.0, total: 62.5 }
    ];
  });

  // Recent Orders state
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>(() => {
    const savedOrders = localStorage.getItem("print_shop_recent_orders");
    if (savedOrders) {
      try {
        return JSON.parse(savedOrders);
      } catch (e) {
        console.error("Failed to parse recent orders from localStorage", e);
      }
    }
    
    const names = ["宣传册印刷", "名片制作", "户外喷绘", "工程图纸", "画册书籍", "标牌标识", "精装书", "UV打印"];
    const statuses = [
      { label: "生产中", color: "blue" },
      { label: "已完成", color: "green" },
      { label: "待送货", color: "orange" },
      { label: "待付款", color: "red" }
    ];
    
    return Array.from({ length: 75 }, (_, i) => {
      const seq = 75 - i;
      return {
        id: `ORD-${String(seq).padStart(3, '0')}`,
        fullId: `ORD-20260325-${String(seq).padStart(3, '0')}`,
        date: "2026-03-25",
        name: names[i % names.length],
        amount: (Math.random() * 2000 + 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        status: statuses[i % statuses.length]
      };
    });
  });

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem("print_shop_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("print_shop_recent_orders", JSON.stringify(recentOrders));
  }, [recentOrders]);

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
  };

  const updateOrder = (updatedOrder: RecentOrder) => {
    setRecentOrders(prev => prev.map(order => order.fullId === updatedOrder.fullId ? updatedOrder : order));
    toast.success("订单信息已更新");
  };

  const deleteOrder = (fullId: string) => {
    setRecentOrders(prev => prev.filter(order => order.fullId !== fullId));
    toast.success("订单已成功删除");
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleSaveOrder = () => {
    if (cart.length === 0) {
      toast.error("清单为空，无法挂单");
      return;
    }
    toast.success("订单已成功挂单保存", {
      description: `客户: ${customerSearch || "散客"} | 金额: ¥${cartTotal.toFixed(2)}`,
    });
    setCart([]);
  };

  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      toast.error("清单为空，无法下单");
      return;
    }
    const orderId = `ORD${new Date().getTime().toString().slice(-8)}`;
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    
    const newOrder: RecentOrder = {
      id: `ORD-${orderId.slice(-3)}`,
      fullId: orderId,
      date: dateStr,
      name: cart[0].name + (cart.length > 1 ? ` 等${cart.length}项` : ""),
      amount: cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      status: { label: "待付款", color: "red" }
    };

    setRecentOrders([newOrder, ...recentOrders]);
    
    toast.success("订单已成功确认下单", {
      description: `订单号: ${orderId}`,
    });
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] text-slate-800 font-sans select-none overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="flex flex-col flex-shrink-0 z-50">
        {/* Main Menu */}
        <div className="bg-red-600 px-6 py-2 flex items-center justify-between shadow-md">
          <div className="flex items-center">
            <nav className="flex space-x-2 text-xl font-bold">
              {NAV_ITEMS.filter(item => {
                if (userRole === "员工") {
                  return item.module !== Module.HR && item.module !== Module.SYSTEM;
                }
                return true;
              }).map((item) => (
                <button 
                  key={item.name}
                  onClick={() => {
                    setActiveModule(item.module as Module);
                    if (item.module === Module.CUSTOMERS || item.module === Module.HR || item.module === Module.SYSTEM) {
                      setActiveSubModule(null);
                    } else {
                      setActiveSubModule(item.subItems[0]?.name || null);
                    }
                  }}
                  className={`px-6 py-4 transition-all flex items-center space-x-3 relative group ${
                    activeModule === item.module 
                      ? "text-white" 
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6" })}
                  <span>{item.name}</span>
                  {activeModule === item.module && (
                    <motion.div 
                      layoutId="nav-underline"
                      className="absolute bottom-1.5 left-6 right-6 h-1 bg-white rounded-full"
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <button className="p-2.5 bg-white/10 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full border-2 border-red-600"></span>
              </button>
              <button className="p-2.5 bg-white/10 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center border-l border-white/20 pl-6 ml-2 group relative">
              <div 
                className="flex items-center space-x-3 cursor-pointer bg-slate-950/40 hover:bg-slate-950/60 px-3 py-1.5 rounded-2xl transition-all"
                onClick={() => {
                  if (isLoggedIn) {
                    setShowUserMenu(!showUserMenu);
                  } else {
                    setIsLoginModalOpen(true);
                  }
                }}
              >
                <div className="flex flex-col items-end -space-y-1">
                  <span className="text-sm font-black text-white">{isLoggedIn ? (userRole === "老板" ? "超级管理员" : "门店员工") : "未登录"}</span>
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider">{isLoggedIn ? (userRole === "老板" ? "系统管理中心" : "业务操作员") : "请登录系统"}</span>
                </div>
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-900 font-bold shadow-lg shadow-black/10 group-hover:scale-105 transition-transform overflow-hidden">
                  {isLoggedIn ? (
                    userRole === "老板" ? <Crown className="w-5 h-5 text-orange-500" /> : <User className="w-5 h-5 text-red-600" />
                  ) : (
                    <UserCheck className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-blue-50 py-2 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-3 border-b border-slate-50 mb-1">
                        <p className="text-xs font-bold text-slate-400 mb-1">当前账号 ({userRole})</p>
                        <p className="text-sm font-black text-slate-900">{userAccount || "admin@erp.com"}</p>
                      </div>
                      <button 
                        onClick={() => setUserRole(userRole === "老板" ? "员工" : "老板")}
                        className="w-full px-4 py-2.5 text-left text-sm font-bold text-blue-600 hover:bg-blue-50 transition-colors flex items-center space-x-3"
                      >
                        <RefreshCcw className="w-4 h-4" />
                        <span>切换为{userRole === "老板" ? "员工" : "老板"}</span>
                      </button>
                      <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center space-x-3">
                        <Settings className="w-4 h-4" />
                        <span>个人设置</span>
                      </button>
                      <button 
                        onClick={() => {
                          setIsLoggedIn(false);
                          setShowUserMenu(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm font-bold text-red-500 hover:bg-red-50 transition-colors flex items-center space-x-3"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>退出登录</span>
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => {
                        setIsLoginModalOpen(true);
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm font-bold text-blue-600 hover:bg-blue-50 transition-colors flex items-center space-x-3"
                    >
                      <Zap className="w-4 h-4" />
                      <span>立即登录</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Secondary Menu (Sub-navigation) */}
        {activeModule !== Module.SYSTEM && activeModule !== Module.HR && activeModule !== Module.CUSTOMERS && (
          <div className="bg-blue-50/50 backdrop-blur-xl border-b border-blue-100/50 px-8 py-2 flex items-center justify-between sticky top-0 z-20 shadow-sm overflow-x-auto">
            <div className="flex items-center space-x-1 relative">
              {NAV_ITEMS.find(item => item.module === activeModule)?.subItems.map((sub) => {
                const isActive = activeSubModule === sub.name;
                return (
                  <button
                    key={sub.name}
                    onClick={() => setActiveSubModule(sub.name)}
                    className={`relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2.5 z-10 ${
                      isActive ? "text-black" : "text-black/60 hover:text-black"
                    }`}
                  >
                    {sub.icon && React.cloneElement(sub.icon as React.ReactElement, { 
                      className: `w-4 h-4 ${isActive ? "text-black" : "text-black/60"}` 
                    })}
                    <span>{sub.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeSubTab"
                        className="absolute inset-0 bg-white shadow-sm rounded-xl -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => {
                  setActiveModule(Module.WORKBENCH);
                  setActiveSubModule("快速开单");
                }}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2.5 ${
                  activeSubModule === "快速开单" 
                    ? "bg-red-600 text-white shadow-xl shadow-red-200" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>新开单</span>
              </button>
              <button 
                onClick={() => {
                  setActiveModule(Module.ORDERS);
                  setActiveSubModule("全部订单");
                }}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2.5 ${
                  activeModule === Module.ORDERS 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Search className="w-4 h-4" />
                <span>查订单</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div 
            key={`${activeModule}-${activeSubModule}`}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex-1 overflow-y-auto bg-[#F8FAFC]"
          >
            {/* Workbench Sub-modules */}
            {activeModule === Module.WORKBENCH && activeSubModule === "快速开单" && (
              <QuickOrder 
                userRole={userRole}
                addToCart={addToCart} 
                customerSearch={customerSearch}
                setCustomerSearch={setCustomerSearch}
                onTopUp={() => setIsTopUpOpen(true)}
                onMemberCard={() => setIsMemberCardOpen(true)}
                recentOrders={recentOrders}
                onUpdateOrder={updateOrder}
                onDeleteOrder={deleteOrder}
              />
            )}
            {activeModule === Module.WORKBENCH && activeSubModule === "外协接单" && <Outsourcing />}
            {activeModule === Module.WORKBENCH && activeSubModule === "送货单" && <DeliveryNote />}
            {activeModule === Module.WORKBENCH && activeSubModule === "我的绩效" && <Performance />}
            {activeModule === Module.WORKBENCH && activeSubModule === "供应商" && <Supplier />}

            {/* System Modules */}
            {activeModule === Module.SYSTEM && activeSubModule === "基础设置" && (
              <BasicSettings onBack={() => setActiveSubModule(null)} />
            )}
            {activeModule === Module.SYSTEM && activeSubModule === "权限管理" && (
              <PermissionManagement onBack={() => setActiveSubModule(null)} />
            )}
            {activeModule === Module.SYSTEM && activeSubModule === "打印模板" && (
              <PrintTemplates onBack={() => setActiveSubModule(null)} />
            )}
            {activeModule === Module.SYSTEM && activeSubModule === "子账号管理" && (
              <SubAccountManagement onBack={() => setActiveSubModule(null)} />
            )}

            {/* Orders */}
            {activeModule === Module.ORDERS && activeSubModule === "全部订单" && (
              <OrderList 
                userRole={userRole}
                title={activeSubModule} 
                onBack={() => {
                  setActiveModule(Module.WORKBENCH);
                  setActiveSubModule("快速开单");
                }} 
                onOrderClick={(id) => {
                  setSelectedOrderId(id);
                  setActiveModule(Module.ORDER_DETAIL);
                }}
              />
            )}
            {activeModule === Module.ORDER_DETAIL && selectedOrderId && (
              <OrderDetail 
                orderId={selectedOrderId} 
                onBack={() => {
                  setActiveModule(Module.ORDERS);
                  setActiveSubModule("全部订单");
                }} 
              />
            )}

            {/* Dashboards for Customers, HR, System */}
            {activeModule === Module.CUSTOMERS && activeSubModule && (
              <CustomerList 
                userRole={userRole}
                level={activeSubModule} 
                onBack={() => setActiveSubModule(null)} 
              />
            )}

            {(activeModule === Module.CUSTOMERS && !activeSubModule || activeModule === Module.HR || activeModule === Module.SYSTEM) && (
              <div className="p-12 max-w-7xl mx-auto w-full">
                <div className="mb-12">
                  <h2 className="text-4xl font-black text-slate-900 flex items-center space-x-4">
                    <span className="w-3 h-10 bg-slate-900 rounded-full"></span>
                    <span>{activeModule}管理</span>
                  </h2>
                  <p className="text-slate-400 text-lg mt-2 font-medium">
                    {activeSubModule ? `当前查看：${activeSubModule}` : "请选择您需要操作的功能模块"}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {NAV_ITEMS.find(n => n.module === activeModule)?.subItems.map((sub, idx) => (
                    <motion.div
                      key={sub.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={{ y: -10, transition: { duration: 0.2 } }}
                      onClick={() => setActiveSubModule(sub.name)}
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-slate-900/5 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className={`relative bg-white border border-slate-100 rounded-[40px] p-8 transition-all h-full flex flex-col items-center text-center ${
                        activeSubModule === sub.name 
                          ? "border-slate-900 shadow-2xl ring-1 ring-slate-900" 
                          : "shadow-sm hover:shadow-xl hover:border-slate-200"
                      }`}>
                        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                          sub.color === "blue" ? "bg-blue-50 text-blue-600" :
                          sub.color === "orange" ? "bg-orange-50 text-orange-600" :
                          sub.color === "green" ? "bg-green-50 text-green-600" :
                          sub.color === "purple" ? "bg-purple-50 text-purple-600" :
                          sub.color === "red" ? "bg-red-50 text-red-600" :
                          sub.color === "yellow" ? "bg-yellow-50 text-yellow-600" :
                          "bg-slate-50 text-slate-600"
                        }`}>
                          {sub.icon && React.cloneElement(sub.icon as React.ReactElement, { className: "w-10 h-10" })}
                        </div>
                        
                        <h3 className="font-black text-slate-900 text-2xl mb-2">{sub.name}</h3>
                        <p className="text-sm text-slate-400 line-clamp-2 mb-6 px-4 font-medium">{sub.desc}</p>
                        
                        <div className="mt-auto pt-6 border-t border-slate-50 w-full flex items-center justify-between">
                          <span className="text-xs font-black text-slate-300 uppercase tracking-widest">{sub.info}</span>
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                            activeSubModule === sub.name ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-300 group-hover:bg-slate-900 group-hover:text-white group-hover:rotate-[-45deg]"
                          }`}>
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        
        {/* Right Sidebar: Shopping Cart (Only for Quick Order) */}
        {activeModule === Module.WORKBENCH && activeSubModule === "快速开单" && (
          <aside className="w-96 bg-white border-l border-slate-100 flex flex-col flex-shrink-0 shadow-2xl z-10">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
              <h3 className="text-xl font-black flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <span>订单清单</span>
                <span className="bg-slate-100 text-slate-900 text-xs px-2 py-1 rounded-lg ml-2">{cart.length}</span>
              </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence initial={false}>
                {cart.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-slate-50 rounded-2xl p-4 border border-slate-100 hover:border-slate-200 transition-all group relative"
                  >
                    <div className="flex justify-between items-start mb-1">
                       <div className="flex items-center space-x-3">
                         <span className="text-base font-black text-slate-900">{item.name}</span>
                       </div>
                       {userRole === "老板" && (
                         <button 
                           onClick={(e) => {
                             e.stopPropagation();
                             removeFromCart(item.id);
                           }}
                           className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                         >
                           <X className="w-4 h-4" />
                         </button>
                       )}
                     </div>
                     <div className="text-xs text-slate-400 font-bold mb-3">{item.specs}</div>
                     <div className="flex justify-between items-center">
                       <div className="flex items-center space-x-3">
                         <span className="text-sm font-black text-slate-600">{item.qty} {item.unit}</span>
                         <span className="text-xs text-slate-300 font-bold">@ ¥{item.price.toFixed(2)}</span>
                       </div>
                       <span className="text-lg font-black text-slate-900">¥{item.total.toFixed(2)}</span>
                     </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {cart.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-200 space-y-4 py-32">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                    <ShoppingCart className="w-10 h-10 opacity-20" />
                  </div>
                  <span className="text-sm font-bold">清单暂无商品</span>
                </div>
              )}
            </div>

            <div className="p-8 bg-white border-t border-slate-100 space-y-6">
               <div className="flex justify-between items-center">
                 <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">合计金额</span>
                 <span className="text-4xl font-black text-slate-900 tracking-tighter">¥{cartTotal.toFixed(2)}</span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <button 
                   onClick={handleSaveOrder}
                   className="bg-slate-100 text-slate-900 py-4 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all active:scale-95"
                 >
                   挂单保存
                 </button>
                 <button 
                   onClick={handleConfirmOrder}
                   className="bg-red-600 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-red-200 hover:bg-red-700 transition-all active:scale-95"
                 >
                   确认下单
                 </button>
               </div>
             </div>
          </aside>
        )}

        {/* Modals */}
        <TopUpModal 
          isOpen={isTopUpOpen} 
          onClose={() => setIsTopUpOpen(false)} 
          customerName={customerSearch || "甲乙传媒"} 
        />
        <MemberCardModal 
          isOpen={isMemberCardOpen} 
          onClose={() => setIsMemberCardOpen(false)} 
          customerName={customerSearch || "甲乙传媒"} 
        />
        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)} 
          onLogin={(account, role) => {
            setIsLoggedIn(true);
            setUserAccount(account);
            setUserRole(role === "boss" ? "老板" : "员工");
            setIsLoginModalOpen(false);
          }}
        />
        <Toaster position="top-center" richColors />
      </main>

      {/* Footer Status Bar */}
      <footer className="bg-white border-t border-slate-100 px-6 py-2 text-[10px] font-black uppercase tracking-widest flex items-center justify-between flex-shrink-0 text-slate-400">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
            <span className="text-slate-900">系统在线</span>
          </div>
          <div className="flex items-center space-x-2">
            <Monitor className="w-3 h-3" />
            <span>终端: 旗舰店</span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="w-3 h-3" />
            <span>操作员: {isLoggedIn ? (userRole === "老板" ? "超级管理员" : "门店员工") : "未登录"}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-3 h-3" />
            <span>
              {currentTime.getFullYear()}-{String(currentTime.getMonth() + 1).padStart(2, '0')}-{String(currentTime.getDate()).padStart(2, '0')} {String(currentTime.getHours()).padStart(2, '0')}:{String(currentTime.getMinutes()).padStart(2, '0')}:{String(currentTime.getSeconds()).padStart(2, '0')}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 hover:text-slate-900 transition-colors">
            <Settings className="w-3 h-3" />
            <span>系统设置</span>
          </button>
          <button className="flex items-center space-x-2 hover:text-slate-900 transition-colors">
            <Activity className="w-3 h-3" />
            <span>运行诊断</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
