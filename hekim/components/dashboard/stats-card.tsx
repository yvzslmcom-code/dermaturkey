"use client";

import {
  Users,
  Stethoscope,
  MessageCircle,
  Eye,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const ICONS: Record<string, LucideIcon> = {
  users: Users,
  stethoscope: Stethoscope,
  "message-circle": MessageCircle,
  eye: Eye,
  calendar: Calendar,
};

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  /** İkon adı (server'dan string geçmek için): users, stethoscope, message-circle, eye, calendar */
  iconName?: keyof typeof ICONS;
}

export function StatsCard({ title, value, description, iconName }: StatsCardProps) {
  const Icon = iconName ? ICONS[iconName] : null;
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        {Icon && <Icon className="size-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
