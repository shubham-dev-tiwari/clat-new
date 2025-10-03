"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Mock questions (in real app, fetch from API)
const allQuestions = [
  {
    id: "1",
    question: "Which Article of the Indian Constitution deals with the Right to Constitutional Remedies?",
    subject: "Legal Aptitude",
    difficulty: "Medium",
  },
  {
    id: "2",
    question: "In a certain code, CHAIR is written as DIBJS. How is TABLE written in that code?",
    subject: "Logical Reasoning",
    difficulty: "Easy",
  },
];

export default function BookmarksPage() {
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState([]);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = () => {
    const bookmarkIds = JSON.parse(localStorage.getItem("clat-bookmarks") || "[]");
    const bookmarked = allQuestions.filter(q => bookmarkIds.includes(q.id));
    setBookmarkedQuestions(bookmarked);
  };

  const removeBookmark = (questionId) => {
    const bookmarks = JSON.parse(localStorage.getItem("clat-bookmarks") || "[]");
    const updated = bookmarks.filter(id => id !== questionId);
    localStorage.setItem("clat-bookmarks", JSON.stringify(updated));
    loadBookmarks();
  };

  const clearAllBookmarks = () => {
    if (confirm("Remove all bookmarks?")) {
      localStorage.setItem("clat-bookmarks", "[]");
      setBookmarkedQuestions([]);
    }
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
      <motion.div variants={fadeIn} className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Bookmarks</span>
          </h1>
          <p className="text-muted-foreground">
            Your saved questions for quick revision
          </p>
        </div>
        {bookmarkedQuestions.length > 0 && (
          <Button variant="outline" onClick={clearAllBookmarks}>
            Clear All
          </Button>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="text-5xl">📚</div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                  {bookmarkedQuestions.length}
                </div>
                <div className="text-sm text-muted-foreground">Questions Bookmarked</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bookmarked Questions */}
      {bookmarkedQuestions.length === 0 ? (
        <motion.div variants={fadeIn}>
          <Card className="border-2 border-dashed">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">No Bookmarks Yet</h3>
              <p className="text-muted-foreground mb-6">
                Start bookmarking questions from the practice dashboard for quick revision
              </p>
              <Button asChild>
                <a href="/practice">Go to Practice</a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {bookmarkedQuestions.map((question, i) => (
              <motion.div
                key={question.id}
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-2 hover:border-primary/30 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-gradient-to-r from-primary to-[#ff9500]">
                            {question.subject}
                          </Badge>
                          <Badge variant="outline">{question.difficulty}</Badge>
                        </div>
                        <CardTitle className="text-lg leading-relaxed">
                          {question.question}
                        </CardTitle>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeBookmark(question.id)}
                        className="flex-shrink-0"
                      >
                        ⭐
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" asChild>
                      <a href="/practice">Practice Now →</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
