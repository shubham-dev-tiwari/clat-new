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

export default function ProgressPage() {
  const [stats, setStats] = useState({
    totalQuestions: 180,
    correctAnswers: 145,
    accuracy: 80.6,
    streak: 15,
    studyTime: 450,
    rank: 47,
  });

  const [subjectStats, setSubjectStats] = useState([
    { name: "Legal Aptitude", attempted: 45, correct: 38, accuracy: 84, trend: "+5%", color: "from-blue-500 to-cyan-500" },
    { name: "Logical Reasoning", attempted: 38, correct: 30, accuracy: 79, trend: "+3%", color: "from-purple-500 to-pink-500" },
    { name: "English Language", attempted: 42, correct: 36, accuracy: 86, trend: "+7%", color: "from-green-500 to-emerald-500" },
    { name: "Current Affairs", attempted: 30, correct: 24, accuracy: 80, trend: "+2%", color: "from-orange-500 to-red-500" },
    { name: "Quantitative Aptitude", attempted: 25, correct: 17, accuracy: 68, trend: "-1%", color: "from-primary to-[#ff9500]" },
  ]);

  const weeklyData = [
    { day: "Mon", questions: 25, accuracy: 82 },
    { day: "Tue", questions: 30, accuracy: 85 },
    { day: "Wed", questions: 22, accuracy: 79 },
    { day: "Thu", questions: 28, accuracy: 88 },
    { day: "Fri", questions: 32, accuracy: 84 },
    { day: "Sat", questions: 27, accuracy: 81 },
    { day: "Sun", questions: 16, accuracy: 90 },
  ];

  const maxQuestions = Math.max(...weeklyData.map(d => d.questions));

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
          Performance <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Analytics</span>
        </h1>
        <p className="text-muted-foreground">
          Detailed insights into your CLAT preparation journey
        </p>
      </motion.div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {[
          { label: "Total Questions", value: stats.totalQuestions, icon: "📚", gradient: "from-blue-500 to-cyan-500", change: "+12" },
          { label: "Correct", value: stats.correctAnswers, icon: "✅", gradient: "from-green-500 to-emerald-500", change: "+8" },
          { label: "Accuracy", value: `${stats.accuracy}%`, icon: "🎯", gradient: "from-primary to-[#ff9500]", change: "+2.3%" },
          { label: "Streak", value: `${stats.streak}d`, icon: "🔥", gradient: "from-red-500 to-orange-500", change: "+2" },
          { label: "Study Time", value: `${stats.studyTime}m`, icon: "⏱️", gradient: "from-purple-500 to-pink-500", change: "+45m" },
          { label: "Your Rank", value: `#${stats.rank}`, icon: "🏆", gradient: "from-yellow-500 to-orange-500", change: "↑3" },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeIn}>
            <Card className="border-2 border-transparent hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                <Badge variant="outline" className="text-xs">
                  {stat.change}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <motion.div variants={fadeIn}>
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="subjects">By Subject</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Subject-wise Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {subjectStats.map((subject, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{subject.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {subject.correct}/{subject.attempted} correct
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={`bg-gradient-to-r ${subject.color} mb-1`}>
                          {subject.accuracy}%
                        </Badge>
                        <div className="text-xs text-green-600">{subject.trend}</div>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <Progress value={subject.accuracy} className="h-3" />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${subject.accuracy}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className={`absolute top-0 left-0 h-3 rounded-full bg-gradient-to-r ${subject.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Weekly Tab */}
          <TabsContent value="weekly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Chart */}
                  <div className="flex items-end gap-2 h-48">
                    {weeklyData.map((day, i) => {
                      const height = (day.questions / maxQuestions) * 100;
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <div className="text-xs text-muted-foreground">{day.questions}</div>
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="w-full bg-gradient-to-t from-primary to-[#ff9500] rounded-t-lg relative group cursor-pointer"
                          >
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                              {day.accuracy}% accuracy
                            </div>
                          </motion.div>
                          <div className="text-sm font-medium">{day.day}</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">180</div>
                      <div className="text-xs text-muted-foreground">Total Questions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">84%</div>
                      <div className="text-xs text-muted-foreground">Avg Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff9500]">26</div>
                      <div className="text-xs text-muted-foreground">Daily Average</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 via-transparent to-[#ff9500]/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🤖</span>
                  AI-Powered Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <span className="text-2xl">💪</span>
                  <div>
                    <h4 className="font-semibold mb-1 text-green-700">Strongest Area</h4>
                    <p className="text-sm">
                      English Language (86% accuracy) - You're performing exceptionally well! 
                      Consider helping others in the forum.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <h4 className="font-semibold mb-1 text-red-700">Needs Improvement</h4>
                    <p className="text-sm">
                      Quantitative Aptitude (68% accuracy) - Practice 10 more questions daily. 
                      Focus on time-speed-distance and percentages.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <span className="text-2xl">📈</span>
                  <div>
                    <h4 className="font-semibold mb-1 text-blue-700">Growth Trend</h4>
                    <p className="text-sm">
                      Your overall accuracy improved by 5.3% this week. Excellent progress! 
                      Maintain this momentum to reach 90% by month-end.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-[#ff9500]/10 border border-[#ff9500]/20 rounded-lg">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <h4 className="font-semibold mb-1" style={{color: "#ff9500"}}>Recommendation</h4>
                    <p className="text-sm">
                      Take a full-length mock test this weekend. Your preparation level suggests 
                      you're ready for 120+ score. Focus on time management.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
