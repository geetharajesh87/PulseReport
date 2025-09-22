
import { Sidebar } from "@/components/Sidebar";
import { MetricsCard } from "@/components/MetricsCard";
import { BudgetChart } from "@/components/BudgetChart";
import { DealsTable } from "@/components/DealsTable";
import { Share, MoreHorizontal } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <nav className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Sonu Chandra</span>
                <span>/</span>
                {/* <span>Construction</span>
                <span>/</span> */}
                <span className="text-gray-900 font-medium">Pulse Report</span>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
                Manage
              </button>
              <button className="flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
                <Share className="w-4 h-4 mr-2" />
                Share
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Project Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-gray-900 font-bold text-sm">×</span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">House Spectrum Ltd</h1>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="flex items-center text-sm text-gray-600">
                    <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                    Certified
                  </span>
                  <span className="flex items-center text-sm text-gray-600">
                    <div className="w-6 h-6 bg-gray-200 rounded-full mr-2"></div>
                    Jessica Parker
                  </span>
                  <span className="text-sm text-gray-500">Edited 7 hrs ago</span>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-sm text-gray-600">Sales</div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-gray-900">5.3</span>
                  <span className="text-sm text-gray-500 ml-1">/10</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Profit</div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-gray-900">2.4</span>
                  <span className="text-sm text-gray-500 ml-1">/10</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Customer</div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-gray-900">7.8</span>
                  <span className="text-sm text-gray-500 ml-1">/10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="mb-8">
            <BudgetChart />
          </div>

          {/* Deals Table */}
          <DealsTable />
        </div>
      </main>
    </div>
  );
}
