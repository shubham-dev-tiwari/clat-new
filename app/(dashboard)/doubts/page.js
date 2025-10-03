"use client";

import { useState } from "react";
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

export default function DoubtsPage() {
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      question: "How to approach passage-based legal reasoning questions?",
      askedBy: "Priya S.",
      subject: "Legal Aptitude",
      status: "Answered",
      answers: 3,
      upvotes: 12,
      timeAgo: "2 hours ago",
      bestAnswer: "Read the passage carefully twice. Identify key legal principles mentioned. Eliminate obviously wrong options first. Focus on what the passage explicitly states rather than general legal knowledge.",
      answeredBy: "Expert Mentor"
    },
    {
      id: 2,
      question: "Difference between void and voidable contracts?",
      askedBy: "Rahul K.",
      subject: "Legal Aptitude",
      status: "Pending",
      answers: 0,
      upvotes: 5,
      timeAgo: "30 mins ago",
      bestAnswer: null
    },
    {
      id: 3,
      question: "Tips for improving reading speed in RC passages?",
      askedBy: "Anjali G.",
      subject: "English Language",
      status: "Answered",
      answers: 5,
      upvotes: 18,
      timeAgo: "1 day ago",
      bestAnswer: "Practice skimming technique. Read the first and last sentence of each paragraph first. Don't subvocalize. Use your finger to guide your eyes. Practice daily with The Hindu editorials.",
      answeredBy: "Community Expert"
    },
  ]);

  const [showAskDoubt, setShowAskDoubt] = useState(false);
  const [newDoubt, setNewDoubt] = useState({
    question: "",
    details: "",
    subject: "Legal Aptitude"
  });

  const handleAskDoubt = () => {
    if (!newDoubt.question || !newDoubt.details) return;

    const doubt = {
      id: Date.now(),
      question: newDoubt.question,
      askedBy: "You",
      subject: newDoubt.subject,
      status: "Pending",
      answers: 0,
      upvotes: 0,
      timeAgo: "Just now",
      bestAnswer: null
    };

    setDoubts([doubt, ...doubts]);
    setNewDoubt({ question: "", details: "", subject: "Legal Aptitude" });
    setShowAskDoubt(false);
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Doubt <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Resolution</span>
            </h1>
            <p className="text-muted-foreground">
              Get your CLAT doubts cleared by experts and community
            </p>
          </div>
          <Button 
            onClick={() => setShowAskDoubt(!showAskDoubt)}
            className="bg-gradient-to-r from-primary to-[#ff9500]"
          >
            {showAskDoubt ? "Cancel" : "❓ Ask Doubt"}
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Doubts", value: "1,234", icon: "❓", color: "from-blue-500 to-cyan-500" },
          { label: "Resolved", value: "987", icon: "✅", color: "from-green-500 to-emerald-500" },
          { label: "Pending", value: "247", icon: "⏳", color: "from-orange-500 to-red-500" },
          { label: "Your Doubts", value: "12", icon: "📝", color: "from-primary to-[#ff9500]" },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeIn}>
            <Card className="border-2 hover:border-primary/30 transition-all">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Ask Doubt Form */}
      <AnimatePresence>
        {showAskDoubt && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle>Ask Your Doubt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Question</label>
                  <Input
                    placeholder="Brief question summary..."
                    value={newDoubt.question}
                    onChange={(e) => setNewDoubt({...newDoubt, question: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Subject</label>
                  <Select 
                    value={newDoubt.subject} 
                    onValueChange={(value) => setNewDoubt({...newDoubt, subject: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Legal Aptitude">Legal Aptitude</SelectItem>
                      <SelectItem value="Logical Reasoning">Logical Reasoning</SelectItem>
                      <SelectItem value="English Language">English Language</SelectItem>
                      <SelectItem value="Current Affairs">Current Affairs</SelectItem>
                      <SelectItem value="Quantitative Aptitude">Quantitative Aptitude</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Details</label>
                  <Textarea
                    placeholder="Provide more context about your doubt..."
                    rows={5}
                    value={newDoubt.details}
                    onChange={(e) => setNewDoubt({...newDoubt, details: e.target.value})}
                  />
                </div>

                <Button 
                  onClick={handleAskDoubt}
                  className="w-full bg-gradient-to-r from-primary to-[#ff9500]"
                  disabled={!newDoubt.question || !newDoubt.details}
                >
                  Submit Doubt
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Doubts List */}
      <div className="space-y-4">
        {doubts.map((doubt, i) => (
          <motion.div
            key={doubt.id}
            variants={fadeIn}
            custom={i}
          >
            <Card className="border-2 hover:border-primary/30 transition-all">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  {/* Upvote Section */}
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      ▲
                    </Button>
                    <div className="font-bold text-primary">{doubt.upvotes}</div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      ▼
                    </Button>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{doubt.question}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <Badge variant="outline">{doubt.subject}</Badge>
                          <span>by <strong>{doubt.askedBy}</strong></span>
                          <span>•</span>
                          <span>{doubt.timeAgo}</span>
                          <span>•</span>
                          <span>💬 {doubt.answers} answers</span>
                        </div>
                      </div>
                      <Badge className={doubt.status === "Answered" ? "bg-green-500" : "bg-orange-500"}>
                        {doubt.status}
                      </Badge>
                    </div>

                    {/* Best Answer */}
                    {doubt.bestAnswer && (
                      <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-600">✓ Best Answer</Badge>
                          <span className="text-sm text-muted-foreground">by {doubt.answeredBy}</span>
                        </div>
                        <p className="text-sm leading-relaxed">{doubt.bestAnswer}</p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        View {doubt.answers} Answers
                      </Button>
                      <Button variant="outline" size="sm">
                        💬 Answer
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
