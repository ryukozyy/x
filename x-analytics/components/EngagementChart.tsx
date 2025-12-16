interface EngagementData {
  labels: string[];
  likes: number[];
  retweets: number[];
  replies: number[];
}

interface EngagementChartProps {
  data: EngagementData;
}

export default function EngagementChart({ data }: EngagementChartProps) {
  const maxValue = Math.max(
    ...data.likes,
    ...data.retweets,
    ...data.replies
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8">
      <h2 className="text-2xl font-bold mb-6">Engagement Trends (Last 7 Days)</h2>

      <div className="space-y-8">
        {/* Likes */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-4 h-4 rounded bg-pink-500"></div>
            <span className="font-semibold">Likes</span>
          </div>
          <div className="flex items-end gap-2 h-32">
            {data.likes.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-pink-500 to-rose-400 rounded-t transition-all hover:from-pink-600 hover:to-rose-500"
                  style={{ height: `${(value / maxValue) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {data.labels[index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Retweets */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-4 h-4 rounded bg-green-500"></div>
            <span className="font-semibold">Retweets</span>
          </div>
          <div className="flex items-end gap-2 h-32">
            {data.retweets.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-green-500 to-emerald-400 rounded-t transition-all hover:from-green-600 hover:to-emerald-500"
                  style={{ height: `${(value / maxValue) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {data.labels[index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Replies */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-4 h-4 rounded bg-blue-500"></div>
            <span className="font-semibold">Replies</span>
          </div>
          <div className="flex items-end gap-2 h-32">
            {data.replies.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t transition-all hover:from-blue-600 hover:to-cyan-500"
                  style={{ height: `${(value / maxValue) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {data.labels[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend Summary */}
      <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <p className="text-2xl font-bold text-pink-500">
            {data.likes.reduce((a, b) => a + b, 0).toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Likes</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-500">
            {data.retweets.reduce((a, b) => a + b, 0).toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Retweets</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-500">
            {data.replies.reduce((a, b) => a + b, 0).toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Replies</p>
        </div>
      </div>
    </div>
  );
}
