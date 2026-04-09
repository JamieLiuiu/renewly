export type PresetCategory =
  | "全部"
  | "热门"
  | "影音娱乐"
  | "效率&工具"
  | "阅读&学习"
  | "社交"

export type PresetProduct = {
  id: string
  name: string
  icon: string
  iconBg: string
  category: PresetCategory
}

export const presetCategories: PresetCategory[] = [
  "全部",
  "热门",
  "影音娱乐",
  "效率&工具",
  "阅读&学习",
  "社交",
]

export const presetProducts: PresetProduct[] = [
  { id: "p1", name: "Spotify", icon: "🎵", iconBg: "#eafbf2", category: "热门" },
  { id: "p2", name: "iCloud", icon: "☁️", iconBg: "#eef7ff", category: "效率&工具" },
  { id: "p3", name: "Linear", icon: "📘", iconBg: "#eef0ff", category: "效率&工具" },
  { id: "p4", name: "HBO GO", icon: "🎬", iconBg: "#f2f3ff", category: "影音娱乐" },
  { id: "p5", name: "HBO Max", icon: "📺", iconBg: "#f3efff", category: "影音娱乐" },
  { id: "p6", name: "Disney+", icon: "✨", iconBg: "#eef3ff", category: "影音娱乐" },
  { id: "p7", name: "YouTube", icon: "▶️", iconBg: "#fff0f0", category: "热门" },
  { id: "p8", name: "Apple Music", icon: "🎼", iconBg: "#fff1f4", category: "影音娱乐" },
  { id: "p9", name: "Apple TV", icon: "🍎", iconBg: "#f3f4f8", category: "影音娱乐" },
  { id: "p10", name: "Notion", icon: "🧩", iconBg: "#f5f5f5", category: "效率&工具" },
]
