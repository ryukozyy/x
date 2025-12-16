interface Stats {
  avgLikes: number;
  avgRetweets: number;
  avgReplies: number;
  engagementRate: string;
  postsPerDay: number;
  topPostLikes: number;
  followerGrowth: string;
  reachScore: number;
}

interface StatsGridProps {
  stats: Stats;
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const statCards = [
    {
      title: "Avg Likes per Post",
      value: stats.avgLikes.toLocaleString(),
      icon: "❤️",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Avg Retweets",
      value: stats.avgRetweets.toLocaleString(),
      icon: "🔄",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Avg Replies",
      value: stats.avgReplies.toLocaleString(),
      icon: "💬",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Engagement Rate",
      value: stats.engagementRate,
      icon: "📈",
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Posts per Day",
      value: stats.postsPerDay.toFixed(1),
      icon: "📝",
      color: "from-orange-500 to-amber-500",
    },
    {
      title: "Top Post Likes",
      value: stats.topPostLikes.toLocaleString(),
      icon: "⭐",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Follower Growth",
      value: stats.followerGrowth,
      icon: "📊",
      color: "from-teal-500 to-green-500",
    },
    {
      title: "Reach Score",
      value: `${stats.reachScore}/100`,
      icon: "🎯",
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((card, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center text-2xl shadow-md`}>
              {card.icon}
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {card.title}
            </h3>
          </div>
          <p className="text-3xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
