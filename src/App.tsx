import React, { useState } from "react"
import { cn } from "./lib/utils"
import {
  Bell,
  Search,
  Mic,
  Home,
  PieChart,
  User,
  Plus,
  X,
  Coffee,
  Printer,
  Bus,
  Beer,
  ReceiptText,
  ChevronLeft,
  CloudSync,
  Folder,
  Users,
  Utensils,
  ChevronRight,
  ShoppingCart,
  QrCode,
  Scan,
  Contact,
  UserPlus,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts"

// Data
const CATEGORIES = [
  { id: "chai", name: "Food", emoji: "☕", icon: Coffee },
  { id: "groceries", name: "groceries", emoji: "🛒", icon: ShoppingCart },
  { id: "academics", name: "Academics", emoji: "🖨️", icon: Printer },
  { id: "commute", name: "Commute", emoji: "🚌", icon: Bus },
  { id: "party", name: "Party", emoji: "🍻", icon: Beer },
]

const RECENT_TRANSACTIONS = [
  {
    id: 1,
    title: "Chai & Samosa",
    category: "chai",
    amount: -40,
    time: "10:30 AM",
    icon: Coffee,
  },
  {
    id: 2,
    title: "Bus to College",
    category: "commute",
    amount: -15,
    time: "08:45 AM",
    icon: Bus,
  },
  {
    id: 3,
    title: "Printouts",
    category: "academics",
    amount: -20,
    time: "Yesterday",
    icon: Printer,
  },
]

const WEEKLY_DATA = [
  { day: "Mon", amount: 120 },
  { day: "Tue", amount: 85 },
  { day: "Wed", amount: 210 },
  { day: "Thu", amount: 45 },
  { day: "Fri", amount: 350 },
  { day: "Sat", amount: 190 },
  { day: "Sun", amount: 60 },
]

function ListRow({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
}) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground">
          {icon}
        </div>
        <div>
          <p className="font-bold text-sm text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground/50" />
    </div>
  )
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSplitModalOpen, setIsSplitModalOpen] = useState(false)
  const [isAddNetworkModalOpen, setIsAddNetworkModalOpen] = useState(false)
  const [networkAddSuccess, setNetworkAddSuccess] = useState(false)
  const [activeTab, setActiveTab] =
    useState<"home" | "insights" | "splits" | "profile">("home")
  const [amount, setAmount] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [note, setNote] = useState("")

  const handleAddFriend = () => {
    setNetworkAddSuccess(true)
    setTimeout(() => {
      setNetworkAddSuccess(false)
      setIsAddNetworkModalOpen(false)
    }, 2500)
  }

  const handleNumberPress = (num: string) => {
    if (amount === "0" && num !== ".") {
      setAmount(num)
    } else if (amount.includes(".") && num === ".") {
      return
    } else {
      setAmount((prev) => prev + num)
    }
  }

  const handleBackspace = () => {
    setAmount((prev) => prev.slice(0, -1))
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background shadow-lg relative flex flex-col font-sans text-foreground">
      {/* Main Content Container */}
      <div className="flex-1 flex flex-col gap-5 px-4 pt-6 pb-24">
        {/* ----- HOME TAB ----- */}
        {activeTab === "home" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header */}
            <div className="w-full flex justify-between items-center">
              <div>
                <p className="text-muted-foreground text-sm font-medium">
                  Good Morning,
                </p>
                <h1 className="text-2xl font-bold text-foreground">
                  Hi Jenifer! 👋
                </h1>
              </div>
              <div className="relative p-2 bg-card rounded-full shadow-sm border border-border/50">
                <Bell className="w-5 h-5 text-foreground" />
                <div className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card"></div>
              </div>
            </div>

            {/* Hero Card */}
            <div className="w-full box-border rounded-2xl p-5 text-white bg-indigo-600 relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-start w-full mb-4">
                <div>
                  <p className="text-primary-foreground/80 text-sm font-medium mb-1">
                    Today's Safe Daily Spend
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight">
                      ₹250
                    </span>
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
                  alt="Profile"
                  className="w-10 h-10 rounded-full border-2 border-white/20 object-cover"
                />
              </div>

              <div className="relative z-10 flex justify-between items-end w-full mt-6 pt-4 border-t border-white/20">
                <div>
                  <p className="text-xs text-primary-foreground/70 mb-0.5">
                    Monthly Pocket Money
                  </p>
                  <p className="font-semibold text-sm">₹5,000</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-primary-foreground/70 mb-0.5">
                    Remaining Budget
                  </p>
                  <p className="font-semibold text-sm">₹4,000</p>
                </div>
              </div>

              <div className="mt-4 bg-black/20 rounded-full py-1.5 px-3 inline-block backdrop-blur-sm">
                <p className="text-xs font-medium text-white/90">
                  16 days left in August
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3 w-full rounded-xl bg-slate-100 py-2.5 px-4 shadow-sm border border-border/50">
              <Search className="w-5 h-5 text-muted-foreground ml-1" />
              <input
                type="text"
                placeholder="Search transactions..."
                className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
              />
              <button className="p-1.5 bg-muted rounded-full text-foreground/70">
                <Mic className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Add Section */}
            <div>
              <h2 className="text-lg font-bold mb-4 flex items-center justify-between">
                Quick Add
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                  Fast
                </span>
              </h2>
              <div className="w-full grid grid-cols-4 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setIsModalOpen(true)}
                    className="flex flex-col items-center justify-center bg-card shadow-sm border border-border/50 rounded-2xl py-3 px-2 shrink-0 active:scale-95 transition-transform"
                  >
                    <span className="text-2xl mb-1.5 block">{cat.emoji}</span>
                    <span className="text-[10px] font-semibold text-muted-foreground text-center leading-tight">
                      {cat.name.split("/")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Ledger */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold">Recent Ledger</h2>
                <button className="text-primary text-xs font-bold">
                  See All
                </button>
              </div>

              {RECENT_TRANSACTIONS.length > 0 ? (
                <div className="space-y-3">
                  {RECENT_TRANSACTIONS.map((tx) => (
                    <div
                      key={tx.id}
                      className="w-full flex items-center justify-between p-3.5 bg-card rounded-2xl shadow-sm border border-border/50"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground">
                          <tx.icon className="w-5 h-5 opacity-80" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{tx.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {tx.time}
                          </p>
                        </div>
                      </div>
                      <p className="font-bold text-foreground">{tx.amount}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-10 flex flex-col items-center justify-center bg-card rounded-2xl border border-dashed border-border text-center">
                  <ReceiptText className="w-10 h-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">
                    No expense entries yet.
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    Tap + to add your first expense.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ----- INSIGHTS TAB ----- */}
        {activeTab === "insights" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex justify-between items-center mb-6 mt-2">
              <h1 className="text-2xl font-bold text-foreground">
                Where Did It Go?
              </h1>
            </div>

            <div className="mb-8">
              <p className="text-muted-foreground text-sm font-medium mb-1">
                Spent This Month
              </p>
              <h2 className="text-4xl font-bold mb-3 tracking-tight">
                ₹1,200
              </h2>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm font-medium text-foreground">
                  ₹77.2 avg. per day
                </span>
                <span className="text-xs bg-secondary/10 text-secondary px-2.5 py-1 rounded-full font-bold border border-secondary/20">
                  Safe To Spend
                </span>
              </div>

              {/* Insights Chart Section */}
              <div className="h-[140px] w-full bg-card p-4 rounded-3xl shadow-sm border border-border/50 flex justify-center items-center overflow-hidden">
                <BarChart
                  width={310}
                  height={120}
                  data={WEEKLY_DATA}
                  margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                >
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "#64748B" }}
                    dy={5}
                  />
                  <YAxis hide />
                  <Tooltip
                    cursor={{ fill: "rgba(79, 70, 229, 0.1)" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar dataKey="amount" radius={[4, 4, 4, 4]}>
                    {WEEKLY_DATA.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.day === "Wed" ? "#F43F5E" : "#4F46E5"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </div>
            </div>

            {/* The Black Hole */}
            <div className="bg-card rounded-3xl p-5 border border-border/50 shadow-sm mb-8">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-foreground">
                <span className="text-2xl">☕</span> The Black Hole
              </h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                Your <strong className="text-foreground">Chai habit</strong>{" "}
                cost you ₹400 this week – that's{" "}
                <strong className="text-destructive">10%</strong> of your
                remaining budget!
              </p>

              <div className="w-full bg-muted rounded-full h-3 mb-2 overflow-hidden">
                <div
                  className="bg-destructive h-full rounded-full"
                  style={{ width: "75%" }}
                ></div>
              </div>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-destructive">₹400 spent</span>
                <span className="text-muted-foreground">₹500 limit</span>
              </div>
            </div>

            {/* Projection */}
            <div className="text-center p-5 bg-primary/5 rounded-3xl border border-primary/10 cursor-pointer hover:bg-primary/10 transition-colors">
              <p className="text-sm font-medium text-foreground">
                Expecting the same budget next month? <br />
                <span className="text-primary mt-1 inline-block">
                  Plan ahead &rarr;
                </span>
              </p>
            </div>
          </div>
        )}

        {/* ----- SPLITS TAB ----- */}
        {activeTab === "splits" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 mt-2">
              <h1 className="text-2xl font-bold text-foreground">
                Split & Settle
              </h1>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsAddNetworkModalOpen(true)}
                  className="p-2 bg-card rounded-full shadow-sm border border-border/50 active:scale-95 transition-transform"
                >
                  <UserPlus className="w-5 h-5 text-foreground" />
                </button>
                <div className="relative p-2 bg-card rounded-full shadow-sm border border-border/50">
                  <Bell className="w-5 h-5 text-foreground" />
                  <div className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card"></div>
                </div>
              </div>
            </div>

            {/* Balance Summary Card */}
            <div className="bg-primary rounded-3xl p-5 mb-8 text-primary-foreground shadow-lg shadow-primary/25 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-black/10 rounded-full blur-xl"></div>

              <div className="relative z-10 flex flex-col mb-4">
                <p className="text-primary-foreground/80 text-sm font-medium mb-1">
                  Net Balance
                </p>
                <span className="text-4xl font-bold tracking-tight">
                  +₹380
                </span>
              </div>

              <div className="relative z-10 flex justify-between items-end mt-6 pt-4 border-t border-white/20">
                <div>
                  <p className="text-xs text-primary-foreground/70 mb-0.5">
                    You Owe
                  </p>
                  <p className="font-semibold text-sm text-destructive-foreground/90">
                    ₹120
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-primary-foreground/70 mb-0.5">
                    You are Owed
                  </p>
                  <p className="font-semibold text-sm text-secondary">₹500</p>
                </div>
              </div>
            </div>

            {/* Frequent Splits */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4">Frequent Splits</h2>
              <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 snap-x">
                {[
                  { name: "Flat 101", emoji: "🏠" },
                  { name: "Rahul", emoji: "👱‍♂️" },
                  { name: "Priya", emoji: "👩🏽" },
                  { name: "Weekend Trip", emoji: "🍕" },
                ].map((person, idx) => (
                  <button
                    key={idx}
                    className="flex flex-col items-center gap-2 shrink-0 snap-start active:scale-95 transition-transform"
                  >
                    <div className="w-14 h-14 rounded-full bg-card shadow-sm border border-border/50 flex items-center justify-center text-2xl">
                      {person.emoji}
                    </div>
                    <span className="text-xs font-semibold text-foreground text-center">
                      {person.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pending Settlements */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold">Needs Action</h2>
                <button className="text-primary text-xs font-bold">
                  See All
                </button>
              </div>
              <div className="space-y-3">
                {/* Scenario A: Owed to you */}
                <div className="flex items-center justify-between p-3.5 bg-card rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
                      className="w-10 h-10 rounded-full bg-muted object-cover border border-border/50"
                      alt="Rahul"
                    />
                    <div>
                      <p className="font-bold text-sm">Rahul</p>
                      <p className="text-xs text-muted-foreground">
                        Yesterday • Pizza
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-500">+₹200</p>
                    <button className="text-[10px] font-bold text-primary mt-1 hover:underline">
                      Remind
                    </button>
                  </div>
                </div>

                {/* Scenario B: You owe */}
                <div className="flex items-center justify-between p-3.5 bg-card rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                      className="w-10 h-10 rounded-full bg-muted object-cover border border-border/50"
                      alt="Priya"
                    />
                    <div>
                      <p className="font-bold text-sm">Priya</p>
                      <p className="text-xs text-muted-foreground">
                        Mon • Uber
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="font-bold text-destructive">-₹150</p>
                    <button className="text-[10px] font-bold text-primary-foreground bg-primary px-3 py-1 rounded-full mt-1 active:scale-95 transition-transform">
                      Pay Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----- PROFILE TAB ----- */}
        {activeTab === "profile" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 pt-2">
            {/* Dark Blue Header */}
            <div className="bg-[#1E293B] text-white rounded-[2rem] p-6 mb-8 shadow-xl shadow-[#1E293B]/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>

              <div className="flex items-center gap-4 relative z-10 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"
                  className="w-16 h-16 rounded-full border-2 border-white/20 object-cover"
                  alt="Richard A. Bachmann"
                />
                <div>
                  <h2 className="text-xl font-bold tracking-tight">
                    Richard A. Bachmann
                  </h2>
                  <p className="text-sm text-white/80 font-medium">
                    UI/UX Designer
                  </p>
                  <p className="text-xs text-white/50 mt-0.5">
                    St. John's College
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="text-center flex-1">
                  <p className="text-xl font-bold text-white">₹1.2k</p>
                  <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1 font-bold">
                    Spent
                  </p>
                </div>
                <div className="w-px h-8 bg-white/10"></div>
                <div className="text-center flex-1">
                  <p className="text-xl font-bold text-white">₹2.8k</p>
                  <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1 font-bold">
                    Remaining
                  </p>
                </div>
                <div className="w-px h-8 bg-white/10"></div>
                <div className="text-center flex-1">
                  <p className="text-xl font-bold text-secondary">85%</p>
                  <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1 font-bold">
                    Save Streak
                  </p>
                </div>
              </div>
            </div>

            {/* Syncthing Vault */}
            <div className="bg-card rounded-2xl p-4 border border-border/50 flex items-center justify-between mb-8 shadow-sm cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <CloudSync className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-foreground">
                    Syncthing Vault
                  </p>
                  <p className="text-xs text-secondary font-medium">
                    Synced 2 mins ago • Secure
                  </p>
                </div>
              </div>
              <div className="w-10 h-6 bg-primary rounded-full relative shadow-inner">
                <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
              </div>
            </div>

            {/* Detailed Lists */}
            <h3 className="text-xs font-bold text-muted-foreground mb-3 px-2 uppercase tracking-wider">
              Detailed Budget Folders
            </h3>
            <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden mb-8">
              <ListRow
                icon={<Folder className="w-5 h-5 opacity-70" />}
                title="Category Groups"
                subtitle="12 active categories"
              />
              <ListRow
                icon={<PieChart className="w-5 h-5 opacity-70" />}
                title="Monthly Fixed"
                subtitle="Rent, Subscriptions"
              />
            </div>

            <h3 className="text-xs font-bold text-muted-foreground mb-3 px-2 uppercase tracking-wider">
              Split Groups
            </h3>
            <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden mb-6">
              <ListRow
                icon={<Users className="w-5 h-5 opacity-70" />}
                title="Shared IOUs"
                subtitle="3 pending settlements"
              />
              <ListRow
                icon={<Utensils className="w-5 h-5 opacity-70" />}
                title="Roommates Groceries"
                subtitle="You owe ₹150"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto z-50 bg-white/95 backdrop-blur border-t border-slate-100 pb-6 pt-2 px-6 flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setActiveTab("home")}
          className={cn(
            "flex flex-col items-center p-2 transition-colors",
            activeTab === "home" ? "text-primary" : "text-muted-foreground",
          )}
        >
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <button
          onClick={() => setActiveTab("insights")}
          className={cn(
            "flex flex-col items-center p-2 transition-colors",
            activeTab === "insights"
              ? "text-primary"
              : "text-muted-foreground",
          )}
        >
          <PieChart className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold">Insights</span>
        </button>

        {/* Central FAB */}
        <div className="relative -top-5">
          <button
            onClick={() =>
              activeTab === "splits"
                ? setIsSplitModalOpen(true)
                : setIsModalOpen(true)
            }
            className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform border-4 border-background"
          >
            <Plus className="w-7 h-7" />
          </button>
        </div>

        <button
          onClick={() => setActiveTab("splits")}
          className={cn(
            "flex flex-col items-center p-2 transition-colors",
            activeTab === "splits" ? "text-primary" : "text-muted-foreground",
          )}
        >
          <Users className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold">Splits</span>
        </button>

        <button
          onClick={() => setActiveTab("profile")}
          className={cn(
            "flex flex-col items-center p-2 transition-colors",
            activeTab === "profile"
              ? "text-primary"
              : "text-muted-foreground",
          )}
        >
          <User className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>

      {/* Quick Add Modal (Bottom Sheet) */}
      {/* ... (Modal code remains exactly the same) ... */}
      <div
        className={cn(
          "absolute inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-300",
          isModalOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={() => setIsModalOpen(false)}
      >
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-2xl transition-transform duration-300 transform",
            isModalOpen ? "translate-y-0" : "translate-y-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-5 pb-8 h-[90%] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Quick Add</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 bg-muted rounded-full"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Amount Display */}
            <div className="flex justify-center items-center gap-1 mb-8">
              <span className="text-4xl font-semibold text-muted-foreground">
                ₹
              </span>
              <span
                className={cn(
                  "text-5xl font-bold tracking-tight",
                  amount ? "text-foreground" : "text-muted-foreground/30",
                )}
              >
                {amount || "0"}
              </span>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-5 gap-2 mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "flex flex-col items-center justify-center py-3 rounded-2xl border transition-colors",
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                      : "bg-muted border-transparent text-foreground hover:bg-muted/80",
                  )}
                >
                  <span className="text-2xl mb-1">{cat.emoji}</span>
                </button>
              ))}
            </div>

            {/* Note */}
            <div className="mb-6">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a quick note..."
                className="w-full bg-muted border-none rounded-xl p-4 text-sm outline-none placeholder:text-muted-foreground/70"
              />
            </div>

            {/* Number Pad */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0].map((num) => (
                <button
                  key={num}
                  onClick={() => handleNumberPress(num.toString())}
                  className="p-4 rounded-2xl bg-card border border-border/50 text-xl font-bold active:bg-muted active:scale-95 transition-all"
                >
                  {num}
                </button>
              ))}
              <button
                onClick={handleBackspace}
                className="p-4 rounded-2xl bg-card border border-border/50 flex justify-center items-center active:bg-muted active:scale-95 transition-all text-muted-foreground"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            {/* Done Button */}
            <button
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
              onClick={() => {
                setAmount("")
                setSelectedCategory(null)
                setNote("")
                setIsModalOpen(false)
              }}
            >
              Add Transaction
            </button>
          </div>
        </div>
      </div>

      {/* Group Expense Modal */}
      <div
        className={cn(
          "absolute inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-300",
          isSplitModalOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={() => setIsSplitModalOpen(false)}
      >
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-2xl transition-transform duration-300 transform",
            isSplitModalOpen ? "translate-y-0" : "translate-y-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-5 pb-8 h-[90%] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-primary">
                New Group Expense
              </h2>
              <button
                onClick={() => setIsSplitModalOpen(false)}
                className="p-2 bg-muted rounded-full"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Amount Display */}
            <div className="flex justify-center items-center gap-1 mb-8">
              <span className="text-4xl font-semibold text-muted-foreground">
                ₹
              </span>
              <span
                className={cn(
                  "text-5xl font-bold tracking-tight",
                  amount ? "text-foreground" : "text-muted-foreground/30",
                )}
              >
                {amount || "0"}
              </span>
            </div>

            <div className="text-center text-sm font-medium text-muted-foreground mb-4">
              Split equally with...
            </div>

            {/* Category Grid / People Grid for this modal */}
            <div className="flex gap-4 overflow-x-auto pb-6 -mx-5 px-5 snap-x justify-center">
              {[
                { name: "Rahul", emoji: "👱‍♂️" },
                { name: "Priya", emoji: "👩🏽" },
                { name: "Flat 101", emoji: "🏠" },
              ].map((cat, idx) => (
                <button
                  key={idx}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-muted border border-transparent text-foreground hover:bg-muted/80 active:scale-95 transition-all"
                >
                  <span className="text-2xl mb-1">{cat.emoji}</span>
                  <span className="text-[10px] font-semibold">
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Note */}
            <div className="mb-6">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What was this for?"
                className="w-full bg-muted border-none rounded-xl p-4 text-sm outline-none placeholder:text-muted-foreground/70"
              />
            </div>

            {/* Number Pad */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0].map((num) => (
                <button
                  key={num}
                  onClick={() => handleNumberPress(num.toString())}
                  className="p-4 rounded-2xl bg-card border border-border/50 text-xl font-bold active:bg-muted active:scale-95 transition-all"
                >
                  {num}
                </button>
              ))}
              <button
                onClick={handleBackspace}
                className="p-4 rounded-2xl bg-card border border-border/50 flex justify-center items-center active:bg-muted active:scale-95 transition-all text-muted-foreground"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            {/* Done Button */}
            <button
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
              onClick={() => {
                setAmount("")
                setNote("")
                setIsSplitModalOpen(false)
              }}
            >
              Split Transaction
            </button>
          </div>
        </div>
      </div>

      {/* Add to Split Network Modal */}
      <div
        className={cn(
          "absolute inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-300",
          isAddNetworkModalOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={() => setIsAddNetworkModalOpen(false)}
      >
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 bg-[#F8F9FA] rounded-t-3xl shadow-2xl transition-transform duration-300 transform h-[80%]",
            isAddNetworkModalOpen ? "translate-y-0" : "translate-y-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag Handle */}
          <div className="w-full flex justify-center pt-3 pb-1">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
          </div>

          <div className="p-5 pb-8 h-full flex flex-col overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Add to your Split Network
              </h2>
              <button
                onClick={() => setIsAddNetworkModalOpen(false)}
                className="p-2 bg-gray-200/50 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {networkAddSuccess ? (
              /* Section 6: Success State */
              <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-500">
                <div className="relative w-32 h-20 mb-4 flex justify-center items-center">
                  <div className="absolute w-14 h-14 bg-indigo-100 rounded-full border-[3px] border-[#F8F9FA] animate-[slideRight_0.5s_ease-out_forwards] -left-10 z-10 flex items-center justify-center text-2xl shadow-sm">
                    👱‍♂️
                  </div>
                  <div className="absolute w-14 h-14 bg-emerald-100 rounded-full border-[3px] border-[#F8F9FA] animate-[slideLeft_0.5s_ease-out_forwards] -right-10 z-0 flex items-center justify-center text-2xl shadow-sm">
                    👋
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center animate-[pop_0.4s_ease-out_0.4s_forwards] opacity-0 scale-50 z-20 text-3xl">
                    ✨🎊
                  </div>
                </div>
                <p className="font-bold text-lg text-gray-800 animate-in slide-in-from-bottom-2 fade-in delay-200 duration-500 fill-mode-both">
                  Added to your network!
                </p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col animate-in fade-in duration-300">
                {/* Section 2: Proximity */}
                <div className="flex gap-3 mb-2">
                  <button className="flex-1 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform shadow-sm">
                    <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                      <Scan className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-gray-800">
                      Scan Friend's QR
                    </span>
                  </button>
                  <button className="flex-1 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform shadow-sm">
                    <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                      <QrCode className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-gray-800">
                      Show My QR Code
                    </span>
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 text-center mb-6 font-medium">
                  Best for linking with roommates right next to you.
                </p>

                {/* Section 3: Search & Contact Bar */}
                <div className="relative mb-6">
                  <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search Khata ID or Phone Number..."
                    className="w-full bg-white border border-gray-200 shadow-sm rounded-2xl py-3.5 pl-11 pr-12 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors text-indigo-600">
                    <Contact className="w-4 h-4" />
                  </button>
                </div>

                {/* Section 4: Suggested Connections */}
                <div className="mb-6 flex-1">
                  <h3 className="text-sm font-bold text-gray-800 mb-3 px-1">
                    Suggested Connections
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3.5 bg-white rounded-2xl border border-gray-200 shadow-sm">
                      <div className="flex items-center gap-3">
                        <img
                          src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
                          className="w-11 h-11 rounded-full bg-gray-100 object-cover border border-gray-200"
                          alt="Rahul Sharma"
                        />
                        <div>
                          <p className="font-bold text-sm text-gray-800">
                            Rahul Sharma
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            From your contacts
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleAddFriend}
                        className="bg-indigo-600 text-white text-xs font-bold px-5 py-2 rounded-full active:scale-95 transition-transform"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-3.5 bg-white rounded-2xl border border-gray-200 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 text-lg">
                          👩🏽
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-800">
                            Priya Patel
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            From your contacts
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleAddFriend}
                        className="bg-indigo-600 text-white text-xs font-bold px-5 py-2 rounded-full active:scale-95 transition-transform"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Section 5: External Invite */}
                <div className="mt-auto bg-indigo-50/80 border border-indigo-100/50 rounded-2xl p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-indigo-900/80">
                    Friend not on Khata yet?
                  </span>
                  <button className="text-sm font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                    Send an Invite Link ↗
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
