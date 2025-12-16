interface ProfileCardProps {
  profile: {
    username: string;
    displayName: string;
    bio: string;
    followers: number;
    following: number;
    tweets: number;
    verified: boolean;
    created: string;
    profileImage: string;
  };
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Cover */}
      <div className="h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

      {/* Profile Info */}
      <div className="px-8 pb-8">
        <div className="flex items-start gap-6 -mt-16">
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              {profile.displayName.charAt(0).toUpperCase()}
            </div>
            {profile.verified && (
              <div className="absolute bottom-2 right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white border-2 border-white dark:border-gray-800">
                ✓
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 mt-16">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-3xl font-bold">{profile.displayName}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-3">@{profile.username}</p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{profile.bio}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              📅 Joined {profile.created}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-8 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-2xl font-bold">{profile.followers.toLocaleString()}</p>
            <p className="text-gray-600 dark:text-gray-400">Followers</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{profile.following.toLocaleString()}</p>
            <p className="text-gray-600 dark:text-gray-400">Following</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{profile.tweets.toLocaleString()}</p>
            <p className="text-gray-600 dark:text-gray-400">Posts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
