"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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

export default function PracticePage() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [stats, setStats] = useState({
    answered: 0,
    correct: 0,
    accuracy: 0
  });
  
  // Filters
  const [subject, setSubject] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    fetchQuestions();
  }, [subject, difficulty]);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "20", subject, difficulty });
      const res = await fetch(`/api/clat-questions?${params}`);
      const data = await res.json();
      setQuestions(data.questions || []);
      setCurrentIndex(0);
    } catch (error) {
      console.error("Failed to fetch questions", error);
    } finally {
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (answer) => {
    if (showExplanation) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    setShowExplanation(true);
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    setStats(prev => ({
      answered: prev.answered + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      accuracy: ((prev.correct + (isCorrect ? 1 : 0)) / (prev.answered + 1) * 100).toFixed(0)
    }));

    // Save to localStorage for progress tracking
    const history = JSON.parse(localStorage.getItem("practice-history") || "[]");
    history.push({
      questionId: currentQuestion.id,
      correct: isCorrect,
      timestamp: Date.now()
    });
    localStorage.setItem("practice-history", JSON.stringify(history));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem("clat-bookmarks") || "[]");
    if (!bookmarks.includes(currentQuestion.id)) {
      bookmarks.push(currentQuestion.id);
      localStorage.setItem("clat-bookmarks", JSON.stringify(bookmarks));
      alert("Question bookmarked!");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">No questions found. Try adjusting filters.</p>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeIn}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          Practice <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Dashboard</span>
        </h1>
        <p className="text-muted-foreground">Master CLAT with targeted practice questions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", value: questions.length, gradient: "from-blue-500 to-cyan-500" },
          { label: "Answered", value: stats.answered, gradient: "from-primary to-[#ff9500]" },
          { label: "Correct", value: stats.correct, gradient: "from-green-500 to-emerald-500" },
          { label: "Accuracy", value: `${stats.accuracy}%`, gradient: "from-purple-500 to-pink-500" }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-2 border-transparent hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Legal Aptitude">Legal Aptitude</SelectItem>
                  <SelectItem value="Logical Reasoning">Logical Reasoning</SelectItem>
                  <SelectItem value="English Language">English Language</SelectItem>
                  <SelectItem value="Current Affairs">Current Affairs</SelectItem>
                  <SelectItem value="Quantitative Aptitude">Quantitative Aptitude</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Difficulty</label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Easy">Easy</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSubject("all");
                  setDifficulty("all");
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Counter */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-base px-4 py-2">
          Question {currentIndex + 1} of {questions.length}
        </Badge>
        <Button variant="ghost" size="sm" onClick={handleBookmark}>
          ⭐ Bookmark
        </Button>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-gradient-to-r from-primary to-[#ff9500]">
                  {currentQuestion.subject}
                </Badge>
                <Badge variant="outline">{currentQuestion.difficulty}</Badge>
              </div>
              <CardTitle className="text-xl leading-relaxed">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              {Object.entries(currentQuestion.options).map(([key, value]) => {
                const isSelected = selectedAnswer === key;
                const isCorrect = key === currentQuestion.correctAnswer;
                const showCorrect = showExplanation && isCorrect;
                const showWrong = showExplanation && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={key}
                    whileHover={{ scale: showExplanation ? 1 : 1.02 }}
                    whileTap={{ scale: showExplanation ? 1 : 0.98 }}
                    onClick={() => handleAnswer(key)}
                    disabled={showExplanation}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      isSelected && !showExplanation
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    } ${
                      showCorrect
                        ? "border-green-500 bg-green-500/10"
                        : ""
                    } ${
                      showWrong
                        ? "border-red-500 bg-red-500/10"
                        : ""
                    }`}
                  >
                    <span className="font-bold mr-3">{key}.</span>
                    <span>{value}</span>
                    {showCorrect && <span className="ml-2 text-green-500">✓</span>}
                    {showWrong && <span className="ml-2 text-red-500">✗</span>}
                  </motion.button>
                );
              })}

              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-[#ff9500]/5 border border-primary/20"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-2xl">💡</span>
                    <strong className="text-primary">Explanation:</strong>
                  </div>
                  <p className="text-sm leading-relaxed ml-9">
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-4">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex-1 md:flex-none"
        >
          ← Previous
        </Button>

        {!showExplanation ? (
          <Button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="flex-1 bg-gradient-to-r from-primary to-[#ff9500]"
          >
            Submit Answer
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={currentIndex === questions.length - 1}
            className="flex-1 bg-gradient-to-r from-primary to-[#ff9500]"
          >
            Next Question →
          </Button>
        )}
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span className="font-semibold">
                {Math.round((currentIndex / questions.length) * 100)}%
              </span>
            </div>
            <Progress 
              value={(currentIndex / questions.length) * 100} 
              className="h-2"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
