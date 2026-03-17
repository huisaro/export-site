"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut, Globe, Menu, X } from "lucide-react";
import { useState } from "react";

interface AdminHeaderProps {
  onMenuClick?: () => void;
  sidebarOpen?: boolean;
}

export function AdminHeader({ onMenuClick, sidebarOpen }: AdminHeaderProps) {
  return (
    <header className="bg-white border-b h-14 sm:h-16 flex items-center px-4 sm:px-6 justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden h-9 w-9"
            onClick={onMenuClick}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        )}
        <Link href="/admin" className="text-lg sm:text-xl font-bold">
          Admin Panel
        </Link>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <Link href="/" className="hidden sm:block">
          <Button variant="ghost" size="sm" className="gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">View Site</span>
          </Button>
        </Link>
        <Link href="/" className="sm:hidden">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Globe className="h-5 w-5" />
          </Button>
        </Link>
        <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex">
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
