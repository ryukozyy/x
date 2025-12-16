import { NextRequest, NextResponse } from "next/server";

// Mock data generator for demo purposes
// In production, this would call the actual Twitter/X API
function generateMockData(username: string) {
  const followers = Math.floor(Math.random() * 50000) + 1000;
  const following = Math.floor(Math.random() * 5000) + 100;
  const tweets = Math.floor(Math.random() * 10000) + 500;

  return {
    username: username,
    displayName: username.charAt(0).toUpperCase() + username.slice(1),
    bio: `Tech enthusiast | Developer | Building cool stuff on the internet 🚀`,
    followers: followers,
    following: following,
    tweets: tweets,
    verified: Math.random() > 0.7,
    created: new Date(2019 + Math.floor(Math.random() * 6), Math.floor(Math.random() * 12), 1).toLocaleDateString("en-US", { year: "numeric", month: "long" }),
    profileImage: "",
    stats: {
      avgLikes: Math.floor(Math.random() * 500) + 50,
      avgRetweets: Math.floor(Math.random() * 100) + 10,
      avgReplies: Math.floor(Math.random() * 50) + 5,
      engagementRate: (Math.random() * 5 + 1).toFixed(2) + "%",
      postsPerDay: Math.random() * 5 + 1,
      topPostLikes: Math.floor(Math.random() * 5000) + 500,
      followerGrowth: (Math.random() > 0.5 ? "+" : "-") + (Math.random() * 10 + 1).toFixed(1) + "%",
      reachScore: Math.floor(Math.random() * 30) + 70,
    },
    engagement: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      likes: Array.from({ length: 7 }, () => Math.floor(Math.random() * 1000) + 100),
      retweets: Array.from({ length: 7 }, () => Math.floor(Math.random() * 200) + 20),
      replies: Array.from({ length: 7 }, () => Math.floor(Math.random() * 100) + 10),
    },
  };
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 }
    );
  }

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Generate mock data
  const data = generateMockData(username);

  return NextResponse.json(data);
}
