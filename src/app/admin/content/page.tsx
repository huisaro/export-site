"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, Search, Edit, Trash2, FileText } from "lucide-react";

const mockContent = [
  { id: "1", key: "hero.title", section: "homepage", zh: "轮毂精英", en: "Wheel Elite", ar: "إيليت ويل" },
  { id: "2", key: "hero.subtitle", section: "homepage", zh: "高端锻造铝合金轮毂专家", en: "Premium Forged Aluminum Wheel Specialist", ar: "متخصص في عجلات الألومنيوم المطروقة الفاخرة" },
  { id: "3", key: "about.description", section: "about", zh: "轮毂精英致力于为客户提供最高品质的锻造铝合金轮毂...", en: "Wheel Elite is committed to providing customers with the highest quality...", ar: "تلتزم إيليت ويل بتزويد العملاء بأعلى جودة..." },
];

export default function ContentPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredContent = mockContent.filter(
    (content) =>
      content.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.section.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Content Management</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Content
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add/Edit Content</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Key</label>
                  <Input placeholder="hero.title" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Section</label>
                  <Input placeholder="homepage" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Chinese (中文)</label>
                <textarea
                  className="w-full min-h-[80px] px-3 py-2 border rounded-md text-sm"
                  placeholder="中文内容"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">English</label>
                <textarea
                  className="w-full min-h-[80px] px-3 py-2 border rounded-md text-sm"
                  placeholder="English content"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Arabic (العربية)</label>
                <textarea
                  className="w-full min-h-[80px] px-3 py-2 border rounded-md text-sm"
                  placeholder="المحتوى العربي"
                  dir="rtl"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="w-full sm:w-auto"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button className="w-full sm:w-auto">Save Content</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 h-10"
              />
            </div>
            <div className="text-sm text-gray-500">
              {filteredContent.length} items
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop Table */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Key</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Chinese</TableHead>
                  <TableHead>English</TableHead>
                  <TableHead>Arabic</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContent.map((content) => (
                  <TableRow key={content.id}>
                    <TableCell className="font-medium">{content.key}</TableCell>
                    <TableCell className="capitalize">{content.section}</TableCell>
                    <TableCell className="max-w-[150px] truncate">{content.zh}</TableCell>
                    <TableCell className="max-w-[150px] truncate">{content.en}</TableCell>
                    <TableCell className="max-w-[150px] truncate" dir="rtl">{content.ar}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile/Tablet Cards */}
          <div className="lg:hidden divide-y">
            {filteredContent.map((content) => (
              <div key={content.id} className="p-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{content.key}</p>
                    <p className="text-xs text-gray-500 capitalize">{content.section}</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <span className="text-xs text-gray-500">中文:</span>
                    <p className="truncate">{content.zh}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <span className="text-xs text-gray-500">EN:</span>
                    <p className="truncate">{content.en}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded" dir="rtl">
                    <span className="text-xs text-gray-500">AR:</span>
                    <p className="truncate">{content.ar}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredContent.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No content found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
