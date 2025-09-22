
import { useState } from "react";
import { ChevronDown, Filter, ArrowUpDown, Search, MoreHorizontal, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const deals = [
  {
    id: "01",
    name: "Acme",
    contact: { name: "Tyra Dhillon", avatar: "TD" },
    email: "tyradhillon@acme.com",
    value: "$3,912",
    source: "Social Networks"
  },
  {
    id: "02", 
    name: "Academic Project",
    contact: { name: "Brittni Lando", avatar: "BL" },
    email: "lando@academicproject.com",
    value: "$2,345",
    source: "Outreach"
  },
  {
    id: "03",
    name: "Aimbus",
    contact: { name: "Kevin Chen", avatar: "KC" },
    email: "chen@aimbus.com", 
    value: "$13,864",
    source: "Referrals"
  },
  {
    id: "04",
    name: "Big Bang Production",
    contact: { name: "Josh Ryan", avatar: "JR" },
    email: "joshryan@gmail.com",
    value: "$6,314", 
    source: "Word-of-mouth"
  },
  {
    id: "05",
    name: "Book Launch",
    contact: { name: "Chieko Chute", avatar: "CC" },
    email: "chieko67@booklaunch.com",
    value: "$5,982",
    source: "Outreach"
  }
];

export function DealsTable() {
  const [selectedDeals, setSelectedDeals] = useState<string[]>([]);

  const toggleSelectAll = () => {
    if (selectedDeals.length === deals.length) {
      setSelectedDeals([]);
    } else {
      setSelectedDeals(deals.map(deal => deal.id));
    }
  };

  const toggleSelectDeal = (dealId: string) => {
    setSelectedDeals(prev => 
      prev.includes(dealId) 
        ? prev.filter(id => id !== dealId)
        : [...prev, dealId]
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
              <span>All deals</span>
              <ChevronDown className="w-4 h-4 ml-2 text-gray-500" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
              <ArrowUpDown className="w-4 h-4 mr-2" />
              Sort
            </button>
            <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
              <Search className="w-4 h-4 mr-2" />
              Search
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" className="bg-red-500 hover:bg-red-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Now
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-12 px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedDeals.length === deals.length}
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deals</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {deals.map((deal) => (
              <tr key={deal.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedDeals.includes(deal.id)}
                    onChange={() => toggleSelectDeal(deal.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {deal.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {deal.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                      <span className="text-xs font-medium text-gray-700">{deal.contact.avatar}</span>
                    </div>
                    <span className="text-sm text-gray-900">{deal.contact.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {deal.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {deal.value}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                    {deal.source}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
