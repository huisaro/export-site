"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Globe, Mail, CreditCard, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
        <Button onClick={handleSave} className="w-full sm:w-auto">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {saved && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          Settings saved successfully!
        </div>
      )}

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="w-full sm:w-auto flex flex-wrap">
          <TabsTrigger value="general" className="flex-1 sm:flex-none">
            <Globe className="h-4 w-4 mr-2 hidden sm:inline" />
            General
          </TabsTrigger>
          <TabsTrigger value="email" className="flex-1 sm:flex-none">
            <Mail className="h-4 w-4 mr-2 hidden sm:inline" />
            Email
          </TabsTrigger>
          <TabsTrigger value="payment" className="flex-1 sm:flex-none">
            <CreditCard className="h-4 w-4 mr-2 hidden sm:inline" />
            Payment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="border-0 shadow-sm">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg">General Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Site Name</label>
                  <Input defaultValue="Wheel Elite" className="h-10" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Default Language</label>
                  <select className="w-full h-10 px-3 border rounded-md text-sm">
                    <option value="zh">Chinese (中文)</option>
                    <option value="en">English</option>
                    <option value="ar">Arabic (العربية)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Site Description</label>
                <textarea
                  className="w-full min-h-[80px] sm:min-h-[100px] px-3 py-2 border rounded-md text-sm"
                  defaultValue="Premium Forged Aluminum Wheel Specialist"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Currency</label>
                  <select className="w-full h-10 px-3 border rounded-md text-sm">
                    <option value="DKK">DKK - Danish Krone</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="CNY">CNY - Chinese Yuan</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Timezone</label>
                  <select className="w-full h-10 px-3 border rounded-md text-sm">
                    <option value="Europe/Copenhagen">Europe/Copenhagen</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Shanghai">Asia/Shanghai</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email">
          <Card className="border-0 shadow-sm">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg">Email Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">SMTP Host</label>
                  <Input placeholder="smtp.example.com" className="h-10" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">SMTP Port</label>
                  <Input placeholder="587" className="h-10" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">SMTP Username</label>
                  <Input placeholder="user@example.com" className="h-10" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">SMTP Password</label>
                  <Input type="password" placeholder="******" className="h-10" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">From Email</label>
                <Input placeholder="noreply@wheelelite.com" className="h-10" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card className="border-0 shadow-sm">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg">Payment Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0 space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Stripe Public Key</label>
                <Input placeholder="pk_live_..." className="h-10" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Stripe Secret Key</label>
                <Input type="password" placeholder="sk_live_..." className="h-10" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="testMode" className="rounded w-4 h-4" />
                <label htmlFor="testMode" className="text-sm">Enable Test Mode</label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
