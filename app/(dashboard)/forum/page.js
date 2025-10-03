"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const categories = [
  "All Topics",
  "Legal Aptitude",
  "Logical Reasoning", 
  "English Language",
  "Current Affairs",
  "Study Tips",
  "Exam Strategy"
];

export default function ForumPage() {
  const [threads, setThreads] = useState([
    {
      id: 1,
      title: "Best strategy for Legal Aptitude preparation?",
      author: "Priya Sharma",
      category: "Legal Aptitude",
      replies: 15,
      views: 234,
      upvotes: 8,
      timeAgo: "2 hours ago",
      isResolved: false,
      excerpt: "I'm struggling with Legal Aptitude section. Any tips on how to improve?"
    },
    {
      id: 2,
      title: "Constitutional Law - Article 370 recent judgments",
      author: "Rahul Kumar",
      category: "Current Affairs",
      replies: 23,
      views: 456,
      upvotes: 12,
      timeAgo: "5 hours ago",
      isResolved: true,
      excerpt: "Discussion on recent SC judgments related to Article 370..."
    },
    {
      id: 3,
      title: "Time management tips for 2-hour mock test",
      author: "Anjali Gupta",
      category: "Exam Strategy",
      replies: 8,
      views: 189,
      upvotes: 5,
      timeAgo: "1 day ago",
      isResolved: false,
      excerpt: "How do you manage to complete all 150 questions in 2 hours?"
    },
  ]);

  const [showNewThread, setShowNewThread] = useState(false);
  const [newThread, setNewThread] = useState({
    title: "",
    category: "Legal Aptitude",
    content: ""
  });
  const [filter, setFilter] = useState("All Topics");

  const handleCreateThread = () => {
    if (!newThread.title || !newThread.content) return;

    const thread = {
      id: Date.now(),
      title: newThread.title,
      author: "You",
      category: newThread.category,
      replies: 0,
      views: 0,
      upvotes: 0,
      timeAgo: "Just now",
      isResolved: false,
      excerpt: newThread.content.substring(0, 100) + "..."
    };

    setThreads([thread, ...threads]);
    setNewThread({ title: "", category: "Legal Aptitude", content: "" });
    setShowNewThread(false);

    // Save to localStorage
    const saved = JSON.parse(localStorage.getItem("forum-threads") || "[]");
    saved.push(thread);
    localStorage.setItem("forum-threads", JSON.stringify(saved));
  };

  const filteredThreads = filter === "All Topics" 
    ? threads 
    : threads.filter(t => t.category === filter);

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Discussion <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Forum</span>
            </h1>
            <p className="text-muted-foreground">
              Connect with fellow CLAT aspirants, share doubts, and learn together
            </p>
          </div>
          <Button 
            onClick={() => setShowNewThread(!showNewThread)}
            className="bg-gradient-to-r from-primary to-[#ff9500]"
          >
            {showNewThread ? "Cancel" : "+ New Thread"}
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Threads", value: "1,234", icon: "💬" },
            { label: "Active Users", value: "5,678", icon: "👥" },
            { label: "Questions Solved", value: "890", icon: "✅" },
            { label: "Today's Posts", value: "45", icon: "📝" },
          ].map((stat, i) => (
            <Card key={i} className="border-2 hover:border-primary/30 transition-all">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* New Thread Form */}
      <AnimatePresence>
        {showNewThread && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle>Create New Thread</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <Input
                    placeholder="What's your question or topic?"
                    value={newThread.title}
                    onChange={(e) => setNewThread({...newThread, title: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select 
                    value={newThread.category} 
                    onValueChange={(value) => setNewThread({...newThread, category: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.slice(1).map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Content</label>
                  <Textarea
                    placeholder="Describe your question or start a discussion..."
                    rows={6}
                    value={newThread.content}
                    onChange={(e) => setNewThread({...newThread, content: e.target.value})}
                  />
                </div>

                <Button 
                  onClick={handleCreateThread}
                  className="w-full bg-gradient-to-r from-primary to-[#ff9500]"
                  disabled={!newThread.title || !newThread.content}
                >
                  Post Thread
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={filter === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat)}
                  className={filter === cat ? "bg-gradient-to-r from-primary to-[#ff9500]" : ""}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Threads List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredThreads.map((thread, i) => (
            <motion.div
              key={thread.id}
              variants={fadeIn}
              custom={i}
              layout
            >
              <Card className="border-2 hover:border-primary/30 transition-all cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Upvote Section */}
                    <div className="flex flex-col items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        ▲
                      </Button>
                      <div className="font-bold text-primary">{thread.upvotes}</div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        ▼
                      </Button>
                    </div>

                    {/* Thread Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2 hover:text-primary transition">
                            {thread.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {thread.excerpt}
                          </p>
                        </div>
                        {thread.isResolved && (
                          <Badge className="bg-green-500">✓ Resolved</Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <Badge variant="outline">{thread.category}</Badge>
                        <span>by <strong>{thread.author}</strong></span>
                        <span>•</span>
                        <span>{thread.timeAgo}</span>
                        <span>•</span>
                        <span>💬 {thread.replies} replies</span>
                        <span>•</span>
                        <span>👁️ {thread.views} views</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
