import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Zap, Search, Bell, Calendar, MessageSquare, User, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { auth, db } from "@/src/lib/firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "@/src/lib/AuthContext";

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    const fetchUserData = async () => {
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
    };

    fetchUserData();
  }, [user, navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-zinc-200 bg-white p-6">
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <Zap className="h-5 w-5 fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight">MentorConnect</span>
        </div>

        <nav className="mt-10 space-y-1">
          <SidebarItem icon={<Calendar className="h-5 w-5" />} label="Sessions" active />
          <SidebarItem icon={<MessageSquare className="h-5 w-5" />} label="Messages" />
          <Link to="/explore">
            <SidebarItem icon={<Search className="h-5 w-5" />} label="Explore Mentors" />
          </Link>
          <SidebarItem icon={<User className="h-5 w-5" />} label="Profile" />
        </nav>

        <div className="absolute bottom-6 left-6 right-6 space-y-1">
          <SidebarItem icon={<Settings className="h-5 w-5" />} label="Settings" />
          <SidebarItem icon={<LogOut className="h-5 w-5" />} label="Logout" onClick={handleLogout} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-10">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">Welcome back, {userData?.displayName?.split(' ')[0] || 'Alex'}</h1>
            <p className="mt-1 text-zinc-500">You have 2 sessions scheduled for this week.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full border-zinc-200">
              <Bell className="h-5 w-5" />
            </Button>
            <Avatar className="h-10 w-10 border border-zinc-200">
              <AvatarImage src={userData?.photoURL || `https://picsum.photos/seed/${user?.uid}/100/100`} />
              <AvatarFallback>{userData?.displayName?.[0] || 'AD'}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Upcoming Sessions */}
          <Card className="lg:col-span-2 rounded-3xl border-zinc-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Upcoming Sessions</CardTitle>
                <CardDescription>Your scheduled mentorship meetings.</CardDescription>
              </div>
              <Button variant="outline" className="rounded-xl border-zinc-200">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SessionItem 
                  mentor="Sarah Chen" 
                  topic="System Design Review" 
                  date="Tomorrow, 10:00 AM" 
                  image="https://picsum.photos/seed/sarah/100/100"
                />
                <SessionItem 
                  mentor="Marcus Thorne" 
                  topic="Career Roadmap" 
                  date="Fri, Apr 16, 2:00 PM" 
                  image="https://picsum.photos/seed/marcus/100/100"
                />
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="space-y-8">
            <Card className="rounded-3xl border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle>Growth Progress</CardTitle>
                <CardDescription>Your learning journey this month.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ProgressItem label="Sessions Completed" value={12} total={15} />
                  <ProgressItem label="Skills Acquired" value={4} total={6} />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-zinc-900 bg-zinc-900 text-white shadow-xl shadow-zinc-200">
              <CardHeader>
                <CardTitle className="text-white">Need Advice?</CardTitle>
                <CardDescription className="text-zinc-400">Ask our AI mentor for quick tips.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Input 
                    placeholder="How do I negotiate my salary?" 
                    className="rounded-xl border-zinc-800 bg-zinc-800 text-white placeholder:text-zinc-500 focus:ring-zinc-700"
                  />
                  <Button size="icon" className="absolute right-1 top-1 h-8 w-8 rounded-lg bg-white text-zinc-900 hover:bg-zinc-100">
                    <Zap className="h-4 w-4 fill-current" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
      "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
      active 
        ? "bg-zinc-900 text-white" 
        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
    )}>
      {icon}
      {label}
    </button>
  );
}

function SessionItem({ mentor, topic, date, image }: { mentor: string; topic: string; date: string; image: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50/50 p-4 transition-all hover:border-zinc-200 hover:bg-white">
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12 border border-zinc-200">
          <AvatarImage src={image} />
          <AvatarFallback>{mentor[0]}</AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-bold text-zinc-900">{topic}</h4>
          <p className="text-sm text-zinc-500">with {mentor}</p>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-semibold text-zinc-900">{date}</div>
        <Button variant="link" className="h-auto p-0 text-xs font-bold text-zinc-900">Join Meeting</Button>
      </div>
    </div>
  );
}

function ProgressItem({ label, value, total }: { label: string; value: number; total: number }) {
  const percentage = (value / total) * 100;
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-zinc-600">{label}</span>
        <span className="font-bold text-zinc-900">{value}/{total}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-zinc-900" 
        />
      </div>
    </div>
  );
}
