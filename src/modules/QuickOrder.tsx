import React, { useState, useEffect } from "react";
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  FileText,
  HelpCircle,
  Package,
  Copy,
  Check,
  Edit,
  Trash2,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const CATEGORY_DATA: Record<string, {
  levels: { l1: string[]; l2: string[]; l3: string[] };
  units: string[];
  defaultUnit: string;
}> = {
  "彩色打印": {
    levels: {
      l1: ["A4", "A3", "A3+", "SRA3", "B4", "B5"],
      l2: ["80g复印纸", "100g彩打纸", "120g彩打纸", "157g铜版纸", "200g铜版纸", "250g铜版纸", "300g铜版纸"],
      l3: ["单面", "双面"]
    },
    units: ["张", "份", "本"],
    defaultUnit: "张"
  },
  "黑白打印": {
    levels: {
      l1: ["A4", "A3", "B4", "B5"],
      l2: ["70g复印纸", "80g复印纸", "100g彩打纸"],
      l3: ["单面", "双面"]
    },
    units: ["张", "份"],
    defaultUnit: "张"
  },
  "写真喷绘": {
    levels: {
      l1: ["PP背胶", "高清相纸", "户内灯片", "户外喷绘", "艺术画布"],
      l2: ["普通膜", "哑膜", "亮膜", "强化膜"],
      l3: ["不裁切", "裁切成品", "留白边"]
    },
    units: ["米", "厘米", "毫米", "平米"],
    defaultUnit: "米"
  },
  "工程图纸": {
    levels: {
      l1: ["A0", "A1", "A2", "A3", "A4"],
      l2: ["80g工程纸", "100g工程纸", "描图纸"],
      l3: ["黑白", "彩色"]
    },
    units: ["张", "延长米"],
    defaultUnit: "张"
  },
  "名片卡片": {
    levels: {
      l1: ["标准名片", "折卡名片", "异形名片"],
      l2: ["300g铜版纸", "特种纸-布纹", "特种纸-珠光", "磨砂PVC"],
      l3: ["直角", "圆角"]
    },
    units: ["盒", "张"],
    defaultUnit: "盒"
  },
  "画册书籍": {
    levels: {
      l1: ["精装书", "简装书", "骑马钉", "无线胶装"],
      l2: ["封面250g/内页157g", "封面300g/内页128g"],
      l3: ["横版", "竖版"]
    },
    units: ["本", "份"],
    defaultUnit: "本"
  },
  "标牌标识": {
    levels: {
      l1: ["亚克力牌", "PVC板", "不锈钢牌", "铝板"],
      l2: ["3mm", "5mm", "8mm", "10mm"],
      l3: ["UV打印", "贴字", "雕刻"]
    },
    units: ["块", "平米", "厘米"],
    defaultUnit: "块"
  },
  "后期加工": {
    levels: {
      l1: ["覆膜", "装订", "裁切", "压痕", "烫金"],
      l2: ["普通", "高档", "进口"],
      l3: ["手工", "机器"]
    },
    units: ["个", "次", "份"],
    defaultUnit: "个"
  }
};

interface CartItem {
  id: string;
  name: string;
  specs: string;
  qty: number;
  unit: string;
  price: number;
  total: number;
}

interface QuickOrderProps {
  userRole: "老板" | "员工";
  addToCart: (item: CartItem) => void;
  customerSearch: string;
  setCustomerSearch: (val: string) => void;
  onTopUp: () => void;
  onMemberCard: () => void;
  recentOrders: any[];
  onUpdateOrder: (order: any) => void;
  onDeleteOrder: (id: string) => void;
}

export default function QuickOrder({ 
  userRole, 
  addToCart, 
  customerSearch, 
  setCustomerSearch, 
  onTopUp, 
  onMemberCard, 
  recentOrders,
  onUpdateOrder,
  onDeleteOrder
}: QuickOrderProps) {
  const [activeCategory, setActiveCategory] = useState("彩色打印");
  const [customCategories, setCustomCategories] = useState<Record<string, any>>(() => {
    const saved = localStorage.getItem("print_shop_custom_categories");
    return saved ? JSON.parse(saved) : {};
  });
  const allCategories = { ...CATEGORY_DATA, ...customCategories };

  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatL1, setNewCatL1] = useState("");
  const [newCatL2, setNewCatL2] = useState("");
  const [newCatL3, setNewCatL3] = useState("");
  const [newCatUnits, setNewCatUnits] = useState("");
  const [newCatDefaultUnit, setNewCatDefaultUnit] = useState("");

  const [selectedL1, setSelectedL1] = useState("");
  const [selectedL2, setSelectedL2] = useState("");
  const [selectedL3, setSelectedL3] = useState("");
  const [customL1, setCustomL1] = useState("");
  const [customL2, setCustomL2] = useState("");
  const [customL3, setCustomL3] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [showCustomerTip, setShowCustomerTip] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingOrder, setEditingOrder] = useState<any>(null);
  const [editName, setEditName] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [deletingOrderId, setDeletingOrderId] = useState<string | null>(null);
  const pageSize = 15; 

  const paginatedOrders = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return recentOrders.slice(start, start + pageSize);
  }, [recentOrders, currentPage]);

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Initialize selections when category changes
  useEffect(() => {
    const data = allCategories[activeCategory];
    if (data) {
      setSelectedL1(data.levels.l1[0] || "");
      setSelectedL2(data.levels.l2[0] || "");
      setSelectedL3(data.levels.l3[0] || "");
      setCustomL1("");
      setCustomL2("");
      setCustomL3("");
      setSelectedUnit(data.defaultUnit || data.units[0] || "");
    }
  }, [activeCategory, customCategories]);

  useEffect(() => {
    localStorage.setItem("print_shop_custom_categories", JSON.stringify(customCategories));
  }, [customCategories]);

  // Pricing state
  const [useAreaCalc, setUseAreaCalc] = useState(true);
  const [width, setWidth] = useState(1.0);
  const [height, setHeight] = useState(1.0);
  const [sets, setSets] = useState(1);
  const [unitPrice, setUnitPrice] = useState(1.5);
  const [totalQty, setTotalQty] = useState(1);
  const [amount, setAmount] = useState(1.5);

  useEffect(() => {
    const tQty = useAreaCalc ? width * height * sets : sets;
    setTotalQty(tQty);
    setAmount(tQty * unitPrice);
  }, [useAreaCalc, width, height, sets, unitPrice]);

  const handleAddToCart = () => {
    const finalL1 = selectedL1 === "其他" ? customL1 : selectedL1;
    const finalL2 = selectedL2 === "其他" ? customL2 : selectedL2;
    const finalL3 = selectedL3 === "其他" ? customL3 : selectedL3;

    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: `${activeCategory}-${finalL1}`,
      specs: `${finalL2}/${finalL3}`,
      qty: totalQty,
      unit: selectedUnit,
      price: unitPrice,
      total: amount
    };
    addToCart(newItem);
  };

  return (
    <div className="flex-1 flex overflow-hidden animate-in fade-in slide-in-from-left-4 duration-500">
      {/* Left Side: Order Entry */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* 2. Order Basic Info Area */}
        <section className="bg-white rounded shadow-sm border border-gray-200 p-4 grid grid-cols-12 gap-4">
          {/* Customer ID */}
          <div className="col-span-4 space-y-3">
            <div className="relative">
              <label className="text-sm text-gray-500 block mb-1 font-bold">识别客户</label>
              <div className="flex items-center group">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    onFocus={() => setShowCustomerTip(true)}
                    onBlur={() => setShowCustomerTip(false)}
                    placeholder="客户名 / 拼音 / 手机号" 
                    className="w-full border border-gray-200 rounded-xl px-4 py-2 text-base focus:border-[#0F172A] focus:ring-4 focus:ring-[#0F172A]/5 outline-none transition-all bg-gray-50 hover:bg-white"
                  />
                  <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 group-hover:text-[#0F172A] transition-colors" />
                </div>
              </div>
              
              {/* Customer Type Quick Filter (定点杆) */}
              <div className="flex items-center space-x-1 mt-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
                {["全部", "会员", "挂账", "散客"].map((type) => {
                  const isActive = (type === "全部" && !customerSearch) || (customerSearch === type);
                  return (
                    <button
                      key={type}
                      onClick={() => setCustomerSearch(type === "全部" ? "" : type)}
                      className={`relative flex-1 py-1.5 text-xs font-black transition-all z-10 ${
                        isActive ? "text-[#0F172A]" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      {type}
                      {isActive && (
                        <motion.div
                          layoutId="customerTypeTab"
                          className="absolute inset-0 bg-white rounded-lg shadow-sm border border-gray-100 -z-10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showCustomerTip && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full left-0 right-0 bg-gray-800 text-white p-3 mt-2 rounded-xl text-xs z-50 shadow-2xl border border-gray-700"
                  >
                    <div className="flex items-start space-x-2">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-400 mt-0.5" />
                      <p className="leading-relaxed">输入后按回车或点击搜索按钮。若未找到老客户，请先新建客户资料。</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-sm text-gray-500 block mb-1">项目名称</label>
                <input type="text" className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" />
              </div>
              <div>
                <label className="text-sm text-gray-500 block mb-1">优先级</label>
                <select className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base">
                  <option>普通</option>
                  <option>加急</option>
                  <option>特急</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">文件路径</label>
              <input type="text" placeholder="图片 / ftp / IP 格式" className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" />
            </div>
          </div>

          {/* Order Info */}
          <div className="col-span-5 grid grid-cols-2 gap-x-4 gap-y-3">
            <div>
              <label className="text-sm text-gray-500 block mb-1">联系人</label>
              <input type="text" className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" />
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">联系电话</label>
              <input type="text" className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" />
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">结算方式</label>
              <select className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base">
                <option>现结</option>
                <option>月结</option>
                <option>预付</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">交货时间</label>
              <input 
                type="datetime-local" 
                defaultValue={new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16)} 
                className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" 
              />
            </div>
            <div className="col-span-2">
              <label className="text-sm text-gray-500 block mb-1">送货地址</label>
              <div className="flex">
                <select className="border border-gray-300 rounded-l px-2 py-1.5 outline-none focus:border-[#0F172A] w-24 text-base">
                  <option>自取</option>
                  <option>送货</option>
                  <option>快递</option>
                </select>
                <input type="text" placeholder="请输入送货地址" className="flex-1 border border-l-0 border-gray-300 rounded-r px-3 py-1.5 outline-none focus:border-[#0F172A] text-base" />
              </div>
            </div>
          </div>

          {/* Right Auxiliary */}
          <div className="col-span-3 border-l border-gray-100 pl-4 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-blue-600 cursor-pointer hover:underline">
                  <FileText className="w-3 h-3" />
                  <span className="text-xs">帮助文档</span>
                </div>
                <div className="flex items-center space-x-2 text-orange-600 cursor-pointer hover:underline">
                  <HelpCircle className="w-3 h-3" />
                  <span className="text-xs">操作指引</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">余额</div>
                <div className="text-xl font-bold text-[#0F172A]">0.00</div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button onClick={onTopUp} className="flex-1 bg-red-50 text-[#0F172A] border border-red-200 py-1 rounded text-sm font-bold hover:bg-red-100">储值</button>
              <button onClick={onMemberCard} className="flex-1 bg-orange-50 text-orange-600 border border-orange-200 py-1 rounded text-sm font-bold hover:bg-orange-100">销售会员卡</button>
            </div>
            <div className="bg-gray-50 p-2 rounded text-xs text-gray-500">
              <div>未结订单：无</div>
              <div className="mt-1">预留备注：-</div>
            </div>
          </div>
        </section>

        {/* 3. Product Service Category Bar */}
        <section className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex items-center bg-white border-b border-gray-100 p-1">
            <div className="flex-1 flex overflow-x-auto no-scrollbar space-x-1 relative">
              {Object.keys(allCategories).map((cat) => {
                const isActive = activeCategory === cat;
                const isCustom = cat in customCategories;
                return (
                  <div key={cat} className="relative group flex-shrink-0">
                    <button 
                      onClick={() => setActiveCategory(cat)}
                      className={`relative px-5 py-2.5 text-sm whitespace-nowrap transition-all z-10 font-bold ${
                        isActive ? "text-[#0F172A]" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      {cat}
                      {isActive && (
                        <motion.div
                          layoutId="activeCategoryTab"
                          className="absolute inset-0 bg-[#0F172A]/5 rounded-lg border border-[#0F172A]/10 -z-10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </button>
                    {isCustom && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          const newCustom = { ...customCategories };
                          delete newCustom[cat];
                          setCustomCategories(newCustom);
                          if (activeCategory === cat) {
                            setActiveCategory("彩色打印");
                          }
                        }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-red-600"
                        title="删除类别"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                );
              })}
              <button 
                onClick={() => setIsAddCategoryModalOpen(true)}
                className="px-4 py-2 text-gray-400 hover:text-blue-600 transition-colors flex items-center space-x-1"
                title="添加新类别"
              >
                <Plus className="w-4 h-4" />
                <span className="text-xs font-bold">其他/新增</span>
              </button>
            </div>

          </div>

          {/* Sub Categories */}
          <div className="p-4 space-y-4">
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-bold text-gray-400 w-12">第1级:</span>
              <div className="flex flex-wrap gap-2 items-center">
                {[...(allCategories[activeCategory]?.levels.l1 || []), "其他"].map(item => {
                  const isCustomOption = item !== "其他" && activeCategory in customCategories;
                  return (
                    <div key={item} className="relative group">
                      <button 
                        onClick={() => setSelectedL1(item)}
                        className={`px-3 py-1 border rounded transition-all ${selectedL1 === item ? "border-[#0F172A] text-[#0F172A] bg-red-50" : "border-gray-200 hover:border-gray-400"}`}
                      >
                        {item}
                      </button>
                      {isCustomOption && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            const newCustom = { ...customCategories };
                            newCustom[activeCategory].levels.l1 = newCustom[activeCategory].levels.l1.filter((i: string) => i !== item);
                            setCustomCategories(newCustom);
                            if (selectedL1 === item) setSelectedL1("");
                          }}
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gray-400 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                        >
                          <X className="w-2 h-2" />
                        </button>
                      )}
                    </div>
                  );
                })}
                {selectedL1 === "其他" && (
                  <input 
                    type="text"
                    value={customL1}
                    onChange={(e) => setCustomL1(e.target.value)}
                    placeholder="输入自定义内容"
                    className="border border-blue-400 rounded px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-blue-100 w-32"
                  />
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-bold text-gray-400 w-12">第2级:</span>
              <div className="flex flex-wrap gap-2 items-center">
                {[...(allCategories[activeCategory]?.levels.l2 || []), "其他"].map(item => {
                  const isCustomOption = item !== "其他" && activeCategory in customCategories;
                  return (
                    <div key={item} className="relative group">
                      <button 
                        onClick={() => setSelectedL2(item)}
                        className={`px-3 py-1 border rounded transition-all ${selectedL2 === item ? "border-[#0F172A] text-[#0F172A] bg-red-50" : "border-gray-200 hover:border-gray-400"}`}
                      >
                        {item}
                      </button>
                      {isCustomOption && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            const newCustom = { ...customCategories };
                            newCustom[activeCategory].levels.l2 = newCustom[activeCategory].levels.l2.filter((i: string) => i !== item);
                            setCustomCategories(newCustom);
                            if (selectedL2 === item) setSelectedL2("");
                          }}
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gray-400 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                        >
                          <X className="w-2 h-2" />
                        </button>
                      )}
                    </div>
                  );
                })}
                {selectedL2 === "其他" && (
                  <input 
                    type="text"
                    value={customL2}
                    onChange={(e) => setCustomL2(e.target.value)}
                    placeholder="输入自定义内容"
                    className="border border-blue-400 rounded px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-blue-100 w-32"
                  />
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-bold text-gray-400 w-12">第3级:</span>
              <div className="flex flex-wrap gap-2 items-center">
                {[...(allCategories[activeCategory]?.levels.l3 || []), "其他"].map(item => {
                  const isCustomOption = item !== "其他" && activeCategory in customCategories;
                  return (
                    <div key={item} className="relative group">
                      <button 
                        onClick={() => setSelectedL3(item)}
                        className={`px-3 py-1 border rounded transition-all ${selectedL3 === item ? "border-[#0F172A] text-[#0F172A] bg-red-50" : "border-gray-200 hover:border-gray-400"}`}
                      >
                        {item}
                      </button>
                      {isCustomOption && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            const newCustom = { ...customCategories };
                            newCustom[activeCategory].levels.l3 = newCustom[activeCategory].levels.l3.filter((i: string) => i !== item);
                            setCustomCategories(newCustom);
                            if (selectedL3 === item) setSelectedL3("");
                          }}
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gray-400 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                        >
                          <X className="w-2 h-2" />
                        </button>
                      )}
                    </div>
                  );
                })}
                {selectedL3 === "其他" && (
                  <input 
                    type="text"
                    value={customL3}
                    onChange={(e) => setCustomL3(e.target.value)}
                    placeholder="输入自定义内容"
                    className="border border-blue-400 rounded px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-blue-100 w-32"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 pt-2">
              <div className="col-span-8">
                <label className="text-sm text-gray-500 block mb-1">制作说明 (限制 250 字符)</label>
                <textarea 
                  className="w-full border border-gray-300 rounded p-2 h-20 outline-none focus:border-[#0F172A] resize-none text-base"
                  placeholder="请输入特殊的制作要求..."
                ></textarea>
              </div>
              <div className="col-span-4 flex flex-col justify-end space-y-2">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input type="checkbox" className="accent-[#0F172A]" />
                    <span className="text-sm">对客免费</span>
                  </label>
                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input type="checkbox" className="accent-[#0F172A]" />
                    <span className="text-sm">锁定议价</span>
                  </label>
                </div>
                <div className="bg-gray-50 p-2 rounded border border-dashed border-gray-300 text-xs text-gray-400">
                  当前类别：{activeCategory} {">"} {selectedL1}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Pricing & Parameters Area */}
        <section className="bg-white rounded shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-1 h-4 bg-[#0F172A] rounded-full"></div>
              <h3 className="text-sm font-black text-slate-800">面价计算 (宽 × 高 × 份数)</h3>
            </div>
            <label className="flex items-center space-x-2 cursor-pointer group">
              <div className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${useAreaCalc ? "bg-[#0F172A] border-[#0F172A]" : "border-gray-300 group-hover:border-gray-400"}`}>
                {useAreaCalc && <Check className="w-3 h-3 text-white" />}
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={useAreaCalc} 
                  onChange={(e) => setUseAreaCalc(e.target.checked)} 
                />
              </div>
              <span className="text-xs text-gray-500 font-bold">启用面积计算</span>
            </label>
          </div>
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-1">
              <label className="text-xs text-gray-400 block mb-1">单位</label>
              <select 
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="w-full border border-gray-300 rounded px-2 py-1.5 outline-none focus:border-[#0F172A] text-sm"
              >
                {allCategories[activeCategory]?.units.map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            {/* Width & Height Group */}
            <div className={`col-span-3 transition-all duration-300 ${useAreaCalc ? "opacity-100" : "opacity-30 pointer-events-none"}`}>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">宽(m)</label>
                  <input 
                    type="number" 
                    value={width} 
                    onChange={(e) => setWidth(Number(e.target.value))}
                    step="0.01"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 outline-none focus:border-[#0F172A] text-sm font-bold text-slate-700" 
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">高(m)</label>
                  <input 
                    type="number" 
                    value={height} 
                    onChange={(e) => setHeight(Number(e.target.value))}
                    step="0.01"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 outline-none focus:border-[#0F172A] text-sm font-bold text-slate-700" 
                  />
                </div>
              </div>
            </div>

            <div className="col-span-2">
              <label className="text-xs text-gray-400 block mb-1">份数</label>
              <div className="flex items-center">
                <button onClick={() => setSets(Math.max(1, sets - 1))} className="border border-gray-300 px-2 py-1.5 rounded-l hover:bg-gray-100"><Minus className="w-3.5 h-3.5" /></button>
                <input 
                  type="number" 
                  value={sets} 
                  onChange={(e) => setSets(Number(e.target.value))}
                  className="w-full border-y border-gray-300 px-2 py-1.5 outline-none text-center text-sm font-bold" 
                />
                <button onClick={() => setSets(sets + 1)} className="border border-gray-300 px-2 py-1.5 rounded-r hover:bg-gray-100"><Plus className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            <div className="col-span-2">
              <label className="text-xs text-gray-400 block mb-1">单价</label>
              <input 
                type="number" 
                value={unitPrice} 
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="w-full border border-gray-300 rounded px-3 py-1.5 outline-none focus:border-[#0F172A] text-sm font-bold" 
              />
            </div>

            <div className="col-span-1">
              <label className="text-xs text-gray-400 block mb-1">总面积</label>
              <div className="py-1">
                <span className="text-lg font-black text-slate-800">{totalQty.toFixed(2)}</span>
                <span className="text-xs text-slate-400 ml-1 font-bold">{selectedUnit}</span>
              </div>
            </div>

            <div className="col-span-3 flex items-center space-x-3">
              <div className="flex-1">
                <label className="text-xs text-gray-400 block mb-1">金额</label>
                <div className="text-2xl font-black text-[#0F172A]">¥{amount.toFixed(2)}</div>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-[2] bg-[#0F172A] text-white py-3 rounded-xl font-black shadow-lg shadow-red-200 hover:bg-red-700 active:scale-95 transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>加入购物车</span>
              </button>
            </div>
          </div>
        </section>

        {/* 6. Bottom Auxiliary Area - Order Information */}
        <section className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden mb-4">
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-base font-black text-slate-800 flex items-center space-x-3">
              <FileText className="w-5 h-5 text-blue-500" />
              <span>最近订单信息 (今日)</span>
            </h3>
            <button className="text-sm text-blue-600 font-bold hover:underline">查看更多</button>
          </div>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-400 uppercase font-black border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">订单编号</th>
                  <th className="px-6 py-4">下单日期</th>
                  <th className="px-6 py-4">项目名称</th>
                  <th className="px-6 py-4">金额</th>
                  <th className="px-6 py-4">状态</th>
                  <th className="px-6 py-4">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedOrders.map((order) => (
                  <tr key={order.fullId} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="text-[#001f3f] font-black text-sm tracking-tight leading-none">
                            {order.fullId.replace(/-/g, '')}
                          </span>
                          <button 
                            onClick={() => handleCopy(order.fullId)}
                            className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors"
                            title="复制单号"
                          >
                            {copiedId === order.fullId ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                        <div className="flex items-center space-x-1.5 text-slate-400">
                          <Package className="w-3.5 h-3.5 opacity-70" />
                          <span className="text-[11px] font-medium">标准生产单</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{order.date}</td>
                    <td className="px-6 py-4 font-black text-slate-800">{order.name}</td>
                    <td className="px-6 py-4 font-black text-slate-900 text-base">¥{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-black ${
                        order.status.color === "blue" ? "bg-blue-50 text-blue-600" :
                        order.status.color === "green" ? "bg-green-50 text-green-600" :
                        order.status.color === "orange" ? "bg-orange-50 text-orange-600" :
                        "bg-red-50 text-red-600"
                      }`}>
                        {order.status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <button className="text-blue-600 font-bold hover:underline">详情</button>
                        <button 
                          onClick={() => {
                            setEditingOrder(order);
                            setEditName(order.name);
                            setEditAmount(order.amount.replace(/,/g, ''));
                            setIsPaid(order.status.label === "已完成");
                          }}
                          className="text-amber-600 font-bold hover:underline"
                        >
                          <span>修改</span>
                        </button>
                        <button 
                          onClick={() => setDeletingOrderId(order.fullId)}
                          className="text-red-600 font-bold hover:underline"
                        >
                          <span>删除</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Footer */}
          <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
              显示第 {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, recentOrders.length)} 条记录，共 {recentOrders.length} 条
            </span>
            <div className="flex items-center space-x-1">
              <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all bg-white border border-gray-200 text-gray-500 hover:border-[#0F172A] hover:text-[#0F172A] disabled:opacity-30 disabled:cursor-not-allowed`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: Math.ceil(recentOrders.length / pageSize) }, (_, i) => i + 1).map((page) => (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all ${
                    currentPage === page 
                      ? "bg-[#0F172A] text-white shadow-lg shadow-gray-200" 
                      : "bg-white border border-gray-200 text-gray-500 hover:border-[#0F172A] hover:text-[#0F172A]"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage(Math.min(Math.ceil(recentOrders.length / pageSize), currentPage + 1))}
                disabled={currentPage === Math.ceil(recentOrders.length / pageSize)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all bg-white border border-gray-200 text-gray-500 hover:border-[#0F172A] hover:text-[#0F172A] disabled:opacity-30 disabled:cursor-not-allowed`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Edit Order Modal */}
        <AnimatePresence>
          {editingOrder && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <h3 className="text-lg font-black text-slate-900">修改订单信息</h3>
                  <button onClick={() => setEditingOrder(null)} className="p-2 hover:bg-white rounded-xl transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">项目名称</label>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">订单金额 (¥)</label>
                    <input 
                      type="number" 
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="space-y-0.5">
                      <span className="text-sm font-black text-slate-900">是否收款</span>
                      <p className="text-[11px] text-slate-400 font-medium">开启后订单状态将变更为“已完成”</p>
                    </div>
                    <button 
                      onClick={() => setIsPaid(!isPaid)}
                      className={`w-12 h-6 rounded-full transition-all relative ${isPaid ? 'bg-green-500' : 'bg-slate-200'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isPaid ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                  <div className="pt-4 flex space-x-3">
                    <button 
                      onClick={() => setEditingOrder(null)}
                      className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all"
                    >
                      取消
                    </button>
                    <button 
                      onClick={() => {
                        onUpdateOrder({
                          ...editingOrder,
                          name: editName,
                          amount: Number(editAmount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
                          status: isPaid 
                            ? { label: "已完成", color: "green" } 
                            : { label: "待付款", color: "red" }
                        });
                        setEditingOrder(null);
                      }}
                      className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                    >
                      保存修改
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deletingOrderId && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden"
              >
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trash2 className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">确认删除订单？</h3>
                  <p className="text-sm text-slate-500 font-medium mb-8">
                    此操作不可撤销，确定要永久删除该订单记录吗？
                  </p>
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setDeletingOrderId(null)}
                      className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all"
                    >
                      取消
                    </button>
                    <button 
                      onClick={() => {
                        onDeleteOrder(deletingOrderId);
                        setDeletingOrderId(null);
                      }}
                      className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200 transition-all"
                    >
                      确认删除
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Add Category Modal */}
        <AnimatePresence>
          {isAddCategoryModalOpen && (
            <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <h3 className="text-lg font-black text-slate-900">新增业务类别</h3>
                  <button onClick={() => setIsAddCategoryModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">类别名称</label>
                    <input 
                      type="text" 
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="如：其他业务"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">第1级选项 (逗号分隔)</label>
                    <input 
                      type="text" 
                      value={newCatL1}
                      onChange={(e) => setNewCatL1(e.target.value)}
                      placeholder="选项1, 选项2"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">第2级选项 (逗号分隔)</label>
                    <input 
                      type="text" 
                      value={newCatL2}
                      onChange={(e) => setNewCatL2(e.target.value)}
                      placeholder="选项A, 选项B"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">第3级选项 (逗号分隔)</label>
                    <input 
                      type="text" 
                      value={newCatL3}
                      onChange={(e) => setNewCatL3(e.target.value)}
                      placeholder="规格1, 规格2"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">单位 (逗号分隔)</label>
                      <input 
                        type="text" 
                        value={newCatUnits}
                        onChange={(e) => setNewCatUnits(e.target.value)}
                        placeholder="个, 次, 份"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1.5">默认单位</label>
                      <input 
                        type="text" 
                        value={newCatDefaultUnit}
                        onChange={(e) => setNewCatDefaultUnit(e.target.value)}
                        placeholder="个"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-0 flex space-x-3">
                  <button 
                    onClick={() => setIsAddCategoryModalOpen(false)}
                    className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all"
                  >
                    取消
                  </button>
                  <button 
                    onClick={() => {
                      if (!newCatName) return;
                      const newCat = {
                        levels: {
                          l1: newCatL1.split(",").map(s => s.trim()).filter(Boolean),
                          l2: newCatL2.split(",").map(s => s.trim()).filter(Boolean),
                          l3: newCatL3.split(",").map(s => s.trim()).filter(Boolean)
                        },
                        units: newCatUnits.split(",").map(s => s.trim()).filter(Boolean),
                        defaultUnit: newCatDefaultUnit.trim()
                      };
                      setCustomCategories({ ...customCategories, [newCatName]: newCat });
                      setActiveCategory(newCatName);
                      setIsAddCategoryModalOpen(false);
                      // Clear form
                      setNewCatName("");
                      setNewCatL1("");
                      setNewCatL2("");
                      setNewCatL3("");
                      setNewCatUnits("");
                      setNewCatDefaultUnit("");
                    }}
                    className="flex-1 px-6 py-3 rounded-xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                  >
                    确认添加
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
