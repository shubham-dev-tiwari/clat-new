"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = () => {
    const data = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    setLeaderboard(data);
    
    // Find user's rank
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const rank = data.findIndex(entry => entry.email === user.email);
    if (rank !== -1) {
      setUserRank(rank + 1);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  };

  const getRankEmoji = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const getRankColor = (rank) => {
    if (rank === 1) return "from-yellow-500 to-orange-500";
    if (rank === 2) return "from-gray-400 to-gray-600";
    if (rank === 3) return "from-orange-600 to-orange-800";
    return "from-primary to-[#ff9500]";
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.1 } }
      }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeIn}>
        <h1 className="text-4xl font-bold mb-2">
          🏆 <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Leaderboard</span>
        </h1>
        <p className="text-muted-foreground">
          Top performers in CLAT mock tests
        </p>
      </motion.div>

      {/* User Rank Card */}
      {userRank && (
        <motion.div variants={fadeIn}>
          <Card className="border-2 border-primary bg-gradient-to-r from-primary/5 to-[#ff9500]/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Your Rank</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                    {getRankEmoji(userRank)}
                  </div>
                </div>
                <Button asChild>
                  <a href="/real-test">Take Test to Improve</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <motion.div variants={fadeIn}>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {/* 2nd Place */}
            <div className="md:order-1 order-2">
              <Card className="border-2 border-gray-400 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-2">🥈</div>
                  <div className="font-semibold mb-1">{leaderboard[1].name}</div>
                  <div className="text-2xl font-bold text-gray-600">{leaderboard[1].score}</div>
                  <Badge variant="outline" className="mt-2">{leaderboard[1].percentage}%</Badge>
                </CardContent>
              </Card>
            </div>

            {/* 1st Place */}
            <div className="md:order-2 order-1">
              <Card className="border-2 border-yellow-500 bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900 dark:to-orange-900 transform md:scale-110">
                <CardContent className="p-6 text-center">
                  <div className="text-6xl mb-2">🥇</div>
                  <div className="font-bold text-lg mb-1">{leaderboard[0].name}</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    {leaderboard[0].score}
                  </div>
                  <Badge className="mt-2 bg-gradient-to-r from-yellow-500 to-orange-500">
                    {leaderboard[0].percentage}%
                  </Badge>
                </CardContent>
              </Card>
            </div>

            {/* 3rd Place */}
            <div className="md:order-3 order-3">
              <Card className="border-2 border-orange-700 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-2">🥉</div>
                  <div className="font-semibold mb-1">{leaderboard[2].name}</div>
                  <div className="text-2xl font-bold text-orange-700">{leaderboard[2].score}</div>
                  <Badge variant="outline" className="mt-2">{leaderboard[2].percentage}%</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      )}

      {/* Full Leaderboard */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardHeader>
            <CardTitle>Full Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            {leaderboard.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏆</div>
                <h3 className="text-xl font-semibold mb-2">No Rankings Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to take a mock test and claim the top spot!
                </p>
                <Button asChild>
                  <a href="/real-test">Take Mock Test</a>
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                      index < 3 
                        ? `bg-gradient-to-r ${getRankColor(index + 1)}/10 border-${getRankColor(index + 1)}/20` 
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`text-2xl font-bold ${
                        index < 3 
                          ? `bg-gradient-to-r ${getRankColor(index + 1)} bg-clip-text text-transparent` 
                          : ""
                      }`}>
                        {getRankEmoji(index + 1)}
                      </div>
                      <div>
                        <div className="font-semibold">{entry.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.correct} correct • {formatTime(entry.timeTaken)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{entry.score}</div>
                      <Badge variant="outline">{entry.percentage}%</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
