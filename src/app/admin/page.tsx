"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Users, FileText, DollarSign, TrendingUp, ShoppingCart } from "lucide-react";

const stats = [
  { title: "Total Products", value: "48", icon: Package, change: "+12%", color: "bg-blue-500" },
  { title: "Total Users", value: "156", icon: Users, change: "+8%", color: "bg-green-500" },
  { title: "Content Pages", value: "12", icon: FileText, change: "+3", color: "bg-purple-500" },
  { title: "Revenue", value: "$45,231", icon: DollarSign, change: "+23%", color: "bg-orange-500" },
];

const recentActivity = [
  { action: "New product added: Monoblock Pro", time: "2 hours ago", type: "product" },
  { action: "Content updated: About page", time: "5 hours ago", type: "content" },
  { action: "New user registered", time: "1 day ago", type: "user" },
  { action: "Order #1234 completed", time: "1 day ago", type: "order" },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Welcome back, Admin
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.color} p-2 sm:p-3 rounded-lg`}>
                  <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-3 sm:space-y-4">
              {recentActivity.map((activity, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 pb-3 sm:pb-4 border-b last:border-0 last:pb-0"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'product' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'content' ? 'bg-purple-100 text-purple-600' :
                    activity.type === 'user' ? 'bg-green-100 text-green-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {activity.type === 'product' && <Package className="h-4 w-4" />}
                    {activity.type === 'content' && <FileText className="h-4 w-4" />}
                    {activity.type === 'user' && <Users className="h-4 w-4" />}
                    {activity.type === 'order' && <ShoppingCart className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <a
                href="/admin/products"
                className="flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-blue-200 transition-colors">
                  <Package className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-center">Add Product</span>
              </a>
              <a
                href="/admin/content"
                className="flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-purple-200 transition-colors">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                </div>
                <span className="text-sm font-medium text-center">Edit Content</span>
              </a>
              <a
                href="/admin/users"
                className="flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-green-200 transition-colors">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                </div>
                <span className="text-sm font-medium text-center">Manage Users</span>
              </a>
              <a
                href="/admin/settings"
                className="flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-orange-200 transition-colors">
                  <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
                </div>
                <span className="text-sm font-medium text-center">View Reports</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
