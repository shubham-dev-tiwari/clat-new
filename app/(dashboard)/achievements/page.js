"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const achievements = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first practice question",
    icon: "👣",
    unlocked: true,
    unlockedDate: "Sep 15, 2025",
    rarity: "Common",
    points: 10,
    color: "from-gray-400 to-gray-600"
  },
  {
    id: 2,
    name: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    unlocked: true,
    unlockedDate: "Sep 22, 2025",
    rarity: "Rare",
    points: 50,
    color: "from-orange-500 to-red-600"
  },
  {
    id: 3,
    name: "Century Club",
    description: "Answer 100 questions correctly",
    icon: "💯",
    unlocked: true,
    unlockedDate: "Sep 28, 2025",
    rarity: "Epic",
    points: 100,
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 4,
    name: "Legal Eagle",
    description: "Master Legal Aptitude (90% accuracy)",
    icon: "⚖️",
    unlocked: false,
    progress: 84,
    rarity: "Legendary",
    points: 200,
    color: "from-yellow-400 to-orange-500"
  },
  {
    id: 5,
    name: "Speed Demon",
    description: "Complete a mock test in under 100 minutes",
    icon: "⚡",
    unlocked: false,
    progress: 65,
    rarity: "Epic",
    points: 150,
    color: "from-cyan-400 to-blue-600"
  },
  {
    id: 6,
    name: "Knowledge Seeker",
    description: "Study for 50 hours total",
    icon: "📚",
    unlocked: false,
    progress: 72,
    rarity: "Rare",
    points: 75,
    color: "from-green-400 to-emerald-600"
  },
];

const milestones = [
  { level: 1, name: "Beginner", xp: 0, unlocked: true },
  { level: 2, name: "Learner", xp: 100, unlocked: true },
  { level: 3, name: "Practitioner", xp: 250, unlocked: true },
  { level: 4, name: "Scholar", xp: 500, unlocked: false },
  { level: 5, name: "Expert", xp: 1000, unlocked: false },
  { level: 6, name: "Master", xp: 2000, unlocked: false },
  { level: 7, name: "Legend", xp: 5000, unlocked: false },
];

export default function AchievementsPage() {
  const [userStats, setUserStats] = useState({
    level: 3,
    currentXP: 420,
    nextLevelXP: 500,
    totalPoints: 350,
    unlockedAchievements: 3,
    rank: "Scholar"
  });

  const xpProgress = (userStats.currentXP / userStats.nextLevelXP) * 100;
  const unlockedCount = achievements.filter(a => a.unlocked).length;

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
          <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Achievements</span>
        </h1>
        <p className="text-muted-foreground">
          Track your progress, earn badges, and level up your CLAT journey
        </p>
      </motion.div>

      {/* Level Card */}
      <motion.div variants={fadeIn}>
        <Card className="border-4 border-primary bg-gradient-to-br from-primary/10 via-transparent to-[#ff9500]/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 text-[200px] opacity-5">🏆</div>
          <CardContent className="p-8 relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Current Level</div>
                <div className="flex items-center gap-3">
                  <div className="text-6xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                    {userStats.level}
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{userStats.rank}</div>
                    <Badge className="bg-gradient-to-r from-primary to-[#ff9500]">
                      {userStats.totalPoints} Points
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground mb-1">Next Level</div>
                <div className="text-3xl font-bold">{userStats.nextLevelXP} XP</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Experience Progress</span>
                <span className="font-semibold">{userStats.currentXP} / {userStats.nextLevelXP} XP</span>
              </div>
              <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-primary to-[#ff9500] rounded-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-3 bg-background/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">{unlockedCount}/{achievements.length}</div>
                <div className="text-xs text-muted-foreground">Achievements</div>
              </div>
              <div className="text-center p-3 bg-background/50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">#{userStats.rank === "Scholar" ? "47" : "N/A"}</div>
                <div className="text-xs text-muted-foreground">Global Rank</div>
              </div>
              <div className="text-center p-3 bg-background/50 rounded-lg">
                <div className="text-2xl font-bold text-[#ff9500]">84%</div>
                <div className="text-xs text-muted-foreground">Completion</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={fadeIn}>
        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
          </TabsList>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement, i) => (
                <motion.div
                  key={achievement.id}
                  variants={fadeIn}
                  custom={i}
                >
                  <Card className={`border-2 transition-all ${
                    achievement.unlocked 
                      ? "border-primary/30 hover:border-primary/50" 
                      : "border-border opacity-60"
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`text-5xl ${!achievement.unlocked && "grayscale opacity-50"}`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold">{achievement.name}</h3>
                            <Badge 
                              className={achievement.unlocked 
                                ? `bg-gradient-to-r ${achievement.color}` 
                                : ""}
                            >
                              {achievement.rarity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {achievement.description}
                          </p>

                          {achievement.unlocked ? (
                            <div>
                              <Badge variant="outline" className="text-xs">
                                ✅ Unlocked on {achievement.unlockedDate}
                              </Badge>
                              <div className="mt-2 text-sm font-semibold text-primary">
                                +{achievement.points} Points
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Progress</span>
                                <span>{achievement.progress}%</span>
                              </div>
                              <Progress value={achievement.progress} className="h-2" />
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones">
            <Card>
              <CardHeader>
                <CardTitle>Level Progression</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone, i) => (
                    <motion.div
                      key={milestone.level}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                        milestone.unlocked
                          ? "border-primary/30 bg-primary/5"
                          : "border-border opacity-50"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold ${
                        milestone.unlocked
                          ? "bg-gradient-to-r from-primary to-[#ff9500] text-white"
                          : "bg-muted"
                      }`}>
                        {milestone.level}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-lg">{milestone.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {milestone.xp} XP required
                        </div>
                      </div>
                      {milestone.unlocked && (
                        <Badge className="bg-green-500">✓ Unlocked</Badge>
                      )}
                      {milestone.level === userStats.level && (
                        <Badge className="bg-gradient-to-r from-primary to-[#ff9500]">
                          Current Level
                        </Badge>
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Rewards Info */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-primary/20">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎁</span>
              How to Earn More Points
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <div className="font-semibold">Answer Questions</div>
                  <div className="text-sm text-muted-foreground">+5 XP per correct answer</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔥</span>
                <div>
                  <div className="font-semibold">Daily Streak</div>
                  <div className="text-sm text-muted-foreground">+10 XP per day</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📝</span>
                <div>
                  <div className="font-semibold">Complete Mock Test</div>
                  <div className="text-sm text-muted-foreground">+50 XP per test</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">💬</span>
                <div>
                  <div className="font-semibold">Help in Forum</div>
                  <div className="text-sm text-muted-foreground">+15 XP per answer</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
