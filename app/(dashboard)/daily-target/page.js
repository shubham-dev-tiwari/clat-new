"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const subjects = [
  { 
    id: "legal", 
    name: "Legal Aptitude", 
    target: 15, 
    icon: "⚖️",
    gradient: "from-blue-500 to-cyan-500"
  },
  { 
    id: "logical", 
    name: "Logical Reasoning", 
    target: 12, 
    icon: "🧩",
    gradient: "from-purple-500 to-pink-500"
  },
  { 
    id: "english", 
    name: "English Language", 
    target: 10, 
    icon: "📝",
    gradient: "from-green-500 to-emerald-500"
  },
  { 
    id: "current", 
    name: "Current Affairs", 
    target: 8, 
    icon: "📰",
    gradient: "from-orange-500 to-red-500"
  },
  { 
    id: "quant", 
    name: "Quantitative Aptitude", 
    target: 5, 
    icon: "🔢",
    gradient: "from-primary to-[#ff9500]"
  },
];

export default function DailyTargetPage() {
  const [progress, setProgress] = useState({});
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    loadProgress();
    loadStreak();
    loadWeeklyData();
  }, []);

  const loadProgress = () => {
    const saved = localStorage.getItem("daily-target-progress");
    const savedDate = localStorage.getItem("daily-target-date");
    const today = new Date().toDateString();

    if (saved && savedDate === today) {
      setProgress(JSON.parse(saved));
    } else {
      // Reset for new day
      const newProgress = {};
      subjects.forEach(s => newProgress[s.id] = 0);
      setProgress(newProgress);
      localStorage.setItem("daily-target-progress", JSON.stringify(newProgress));
      localStorage.setItem("daily-target-date", today);
    }
  };

  const loadStreak = () => {
    const currentStreak = parseInt(localStorage.getItem("daily-streak") || "0");
    const best = parseInt(localStorage.getItem("best-streak") || "0");
    setStreak(currentStreak);
    setBestStreak(best);
  };

  const loadWeeklyData = () => {
    const history = JSON.parse(localStorage.getItem("weekly-progress") || "[]");
    setWeeklyData(history);
  };

  const incrementProgress = (subjectId) => {
    const newProgress = { ...progress };
    const subject = subjects.find(s => s.id === subjectId);
    
    if (newProgress[subjectId] < subject.target) {
      newProgress[subjectId]++;
      setProgress(newProgress);
      localStorage.setItem("daily-target-progress", JSON.stringify(newProgress));
      
      // Check if all targets completed
      checkDailyCompletion(newProgress);
    }
  };

  const checkDailyCompletion = (currentProgress) => {
    const allCompleted = subjects.every(
      s => currentProgress[s.id] >= s.target
    );
    
    if (allCompleted) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem("daily-streak", newStreak.toString());
      
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
        localStorage.setItem("best-streak", newStreak.toString());
      }
    }
  };

  const totalProgress = subjects.reduce((sum, s) => sum + (progress[s.id] || 0), 0);
  const totalTarget = subjects.reduce((sum, s) => sum + s.target, 0);
  const overallProgress = (totalProgress / totalTarget) * 100;
  const isCompleted = totalProgress >= totalTarget;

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
          Daily <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Target</span>
        </h1>
        <p className="text-muted-foreground">
          Complete your daily goals and maintain your streak 🔥
        </p>
      </motion.div>

      {/* Streak Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Streak */}
        <motion.div variants={fadeIn}>
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <CardContent className="p-8 relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Current Streak</span>
                {isCompleted && (
                  <Badge className="bg-green-500">Today Complete!</Badge>
                )}
              </div>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                  className="text-6xl"
                >
                  🔥
                </motion.div>
                <div>
                  <div className="text-5xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                    {streak}
                  </div>
                  <div className="text-sm text-muted-foreground">Days in a row</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Best Streak */}
        <motion.div variants={fadeIn}>
          <Card className="border-2 border-[#ff9500]/20 bg-gradient-to-br from-[#ff9500]/5 to-transparent">
            <CardContent className="p-8">
              <div className="mb-4">
                <span className="text-sm font-medium text-muted-foreground">Best Streak</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-6xl">🏆</div>
                <div>
                  <div className="text-5xl font-bold bg-gradient-to-r from-[#ff9500] to-primary bg-clip-text text-transparent">
                    {bestStreak}
                  </div>
                  <div className="text-sm text-muted-foreground">Personal record</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Overall Progress */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Today's Overall Progress</CardTitle>
              <Badge variant="outline" className="text-lg px-4 py-1">
                {totalProgress} / {totalTarget}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Questions Solved</span>
                <span className="font-semibold text-foreground">
                  {Math.round(overallProgress)}%
                </span>
              </div>
              <Progress value={overallProgress} className="h-3" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Subject-wise Progress */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Subject Progress</h2>
        
        <div className="grid gap-4">
          {subjects.map((subject, index) => {
            const subjectProgress = progress[subject.id] || 0;
            const percentage = (subjectProgress / subject.target) * 100;
            const isComplete = subjectProgress >= subject.target;

            return (
              <motion.div
                key={subject.id}
                variants={fadeIn}
                custom={index}
              >
                <Card className={`border-2 transition-all ${
                  isComplete 
                    ? "border-green-500/50 bg-green-500/5" 
                    : "border-border hover:border-primary/30"
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`text-4xl ${isComplete ? "animate-bounce" : ""}`}>
                          {subject.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Target: {subject.target} questions
                          </p>
                        </div>
                      </div>
                      {isComplete && (
                        <Badge className="bg-green-500">
                          ✓ Complete
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">
                          {subjectProgress} / {subject.target}
                        </span>
                      </div>
                      
                      <div className="relative">
                        <Progress value={percentage} className="h-2" />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className={`absolute top-0 left-0 h-2 rounded-full bg-gradient-to-r ${subject.gradient}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          size="sm"
                          onClick={() => incrementProgress(subject.id)}
                          disabled={isComplete}
                          className={`flex-1 bg-gradient-to-r ${subject.gradient}`}
                        >
                          {isComplete ? "Completed 🎉" : "Practice Now"}
                        </Button>
                        <Link href={`/practice?subject=${subject.name}`}>
                          <Button size="sm" variant="outline">
                            View Questions →
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Weekly Calendar Placeholder */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardHeader>
            <CardTitle>This Week's Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                <div key={i} className="text-center">
                  <div className="text-xs text-muted-foreground mb-2">{day}</div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-full aspect-square rounded-lg border-2 flex items-center justify-center ${
                      i <= 3 
                        ? "border-primary bg-primary/10" 
                        : "border-border"
                    }`}
                  >
                    {i <= 3 ? "✓" : ""}
                  </motion.div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Motivational Quote */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 via-transparent to-[#ff9500]/5">
          <CardContent className="p-6 text-center">
            <p className="text-lg font-medium mb-2">
              "Success is the sum of small efforts repeated day in and day out."
            </p>
            <p className="text-sm text-muted-foreground">— Robert Collier</p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
