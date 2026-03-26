import React from "react";
import { Monitor, Settings, AlertCircle, CheckCircle2, Clock, Zap } from "lucide-react";

const MOCK_EQUIPMENT = [
  { id: "EQ001", name: "柯尼卡美能达 C6000", type: "彩色数码印刷机", status: "运行中", job: "甲乙传媒-画册", progress: 65, health: "良好" },
  { id: "EQ002", name: "理光 Pro C7200", type: "彩色数码印刷机", status: "空闲", job: "-", progress: 0, health: "良好" },
  { id: "EQ003", name: "爱普生 P20080", type: "大幅面写真机", status: "故障", job: "-", progress: 0, health: "需维修" },
  { id: "EQ004", name: "精工 1024", type: "户外喷绘机", status: "运行中", job: "丙丁广告-背景墙", progress: 30, health: "良好" },
  { id: "EQ005", name: "全自动胶装机", type: "后道设备", status: "待机", job: "-", progress: 0, health: "良好" },
];

export default function EquipmentQuery() {
  return (
    <div className="p-4 space-y-4 animate-in zoom-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Monitor className="w-5 h-5 text-purple-600" />
          <span>设备查询</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-white border border-gray-200 text-gray-600 px-4 py-1.5 rounded text-sm hover:bg-gray-50 flex items-center space-x-1">
            <Settings className="w-4 h-4" />
            <span>设备维护</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_EQUIPMENT.map((eq) => (
          <div key={eq.id} className="bg-white rounded shadow-sm border border-gray-200 p-4 space-y-3 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm text-gray-400 font-mono">{eq.id}</div>
                <div className="font-bold text-gray-800 text-base">{eq.name}</div>
                <div className="text-xs text-gray-500">{eq.type}</div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                eq.status === "运行中" ? "bg-orange-100 text-orange-600" :
                eq.status === "空闲" ? "bg-green-100 text-green-600" :
                eq.status === "故障" ? "bg-red-100 text-red-600" :
                "bg-blue-100 text-blue-600"
              }`}>
                {eq.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">当前任务:</span>
                <span className="text-gray-600 font-medium">{eq.job}</span>
              </div>
              {eq.status === "运行中" && (
                <div className="space-y-1">
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${eq.progress}%` }}></div>
                  </div>
                  <div className="text-right text-xs text-orange-600 font-bold">{eq.progress}%</div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-50">
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${eq.health === "良好" ? "bg-green-500" : "bg-red-500"}`}></div>
                <span className="text-xs text-gray-400">健康度: {eq.health}</span>
              </div>
              <button className="text-blue-600 text-xs hover:underline">查看详情</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
