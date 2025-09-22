
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MoreHorizontal, RefreshCw } from "lucide-react";

const data = [
  { date: "2 May, 23", revenues: 12000, expenditures: 8000 },
  { date: "9 May", revenues: 14000, expenditures: 9000 },
  { date: "16 May", revenues: 13000, expenditures: 8500 },
  { date: "23 May", revenues: 15000, expenditures: 9500 },
  { date: "30 May", revenues: 16000, expenditures: 10000 },
  { date: "6 Jun", revenues: 18000, expenditures: 11000 },
  { date: "13 Jun", revenues: 17000, expenditures: 10500 },
  { date: "20 Jun", revenues: 19000, expenditures: 12000 },
  { date: "Jan 17, 24", revenues: 20000, expenditures: 13000 },
];

export function BudgetChart() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Consolidated budget</h3>
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Revenues</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Expenditures</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <RefreshCw className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Time Period Selector */}
      <div className="flex items-center space-x-2 mb-6">
        <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">D</button>
        <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">M</button>
        <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">Y</button>
        <button className="px-3 py-1 text-sm bg-gray-100 text-gray-900 rounded font-medium">All</button>
        <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">Custom</button>
        <span className="text-sm text-gray-500 ml-4">+ $0 - $20,000</span>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            />
            <Line 
              type="monotone" 
              dataKey="revenues" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="expenditures" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Annotations */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span>Jan 17, 24</span>
            <span className="ml-2 text-green-600 font-medium">+$9,292</span>
          </div>
          <div className="flex items-center">
            <span>$13,546</span>
            <span className="ml-1 text-green-600">+$5,413</span>
          </div>
          <div className="flex items-center">
            <span className="text-green-600">+24.8%</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span>$4,254</span>
            <span className="ml-1 text-green-600">-$2,768</span>
          </div>
          <div className="flex items-center">
            <span className="text-green-600">+3.4%</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span>Today, Nov 6, 24</span>
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <span>Est. 15 Mar, 25</span>
          </div>
        </div>
      </div>
    </div>
  );
}
