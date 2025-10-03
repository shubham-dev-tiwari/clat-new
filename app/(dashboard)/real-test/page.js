"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Mock 150 questions (abbreviated for demo)
const generateMockTest = () => {
  const subjects = ["Legal Aptitude", "Logical Reasoning", "English Language", "Current Affairs", "Quantitative Aptitude"];
  const difficulties = ["Easy", "Medium", "Hard"];
  
  return Array.from({ length: 150 }, (_, i) => ({
    id: `test-${i + 1}`,
    question: `Mock Test Question ${i + 1}: This is a sample CLAT question for practice purposes.`,
    options: {
      A: "Option A - First answer choice",
      B: "Option B - Second answer choice",
      C: "Option C - Third answer choice",
      D: "Option D - Fourth answer choice"
    },
    correctAnswer: ["A", "B", "C", "D"][Math.floor(Math.random() * 4)],
    subject: subjects[Math.floor(i / 30)],
    difficulty: difficulties[Math.floor(Math.random() * 3)],
  }));
};

export default function RealTestPage() {
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    // Check for saved test
    const savedTest = localStorage.getItem("current-mock-test");
    if (savedTest) {
      const parsed = JSON.parse(savedTest);
      const timePassed = Math.floor((Date.now() - parsed.startTime) / 1000);
      const remaining = Math.max(0, 7200 - timePassed);
      
      if (remaining > 0) {
        setQuestions(parsed.questions);
        setAnswers(parsed.answers || {});
        setTimeLeft(remaining);
        setTestStarted(true);
        setCurrentIndex(parsed.currentIndex || 0);
      }
    }
  }, []);

  useEffect(() => {
    if (!testStarted || testCompleted) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmitTest(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [testStarted, testCompleted]);

  useEffect(() => {
    if (testStarted && !testCompleted && questions.length > 0) {
      const testData = {
        questions,
        answers,
        currentIndex,
        startTime: Date.now() - (7200 - timeLeft) * 1000,
      };
      localStorage.setItem("current-mock-test", JSON.stringify(testData));
    }
  }, [answers, currentIndex, testStarted, testCompleted, questions, timeLeft]);

  const startTest = () => {
    const mockQuestions = generateMockTest();
    setQuestions(mockQuestions);
    setTestStarted(true);
    setTimeLeft(7200);
    setAnswers({});
    setCurrentIndex(0);
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmitTest = (autoSubmit = false) => {
    setShowSubmitDialog(false);
    setTestCompleted(true);
    
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach(q => {
      if (!answers[q.id]) {
        unanswered++;
      } else if (answers[q.id] === q.correctAnswer) {
        correct++;
      } else {
        wrong++;
      }
    });

    const score = correct * 4 - wrong * 1;
    const percentage = ((correct / questions.length) * 100).toFixed(2);
    
    const testResults = {
      totalQuestions: questions.length,
      correct,
      wrong,
      unanswered,
      score,
      percentage,
      timeTaken: 7200 - timeLeft,
      completedAt: new Date().toISOString(),
      autoSubmitted: autoSubmit,
    };

    setResults(testResults);
    
    // Save to leaderboard
    saveToLeaderboard(testResults);
    
    // Save to history
    const history = JSON.parse(localStorage.getItem("mock-test-history") || "[]");
    history.push(testResults);
    localStorage.setItem("mock-test-history", JSON.stringify(history));
    localStorage.removeItem("current-mock-test");
  };

  const saveToLeaderboard = (testResults) => {
    const leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    
    leaderboard.push({
      name: user.name || "Anonymous",
      email: user.email || "demo@clatprep.com",
      score: testResults.score,
      percentage: testResults.percentage,
      correct: testResults.correct,
      timeTaken: testResults.timeTaken,
      completedAt: testResults.completedAt,
    });
    
    // Sort by score descending
    leaderboard.sort((a, b) => b.score - a.score);
    
    // Keep top 100
    if (leaderboard.length > 100) {
      leaderboard.length = 100;
    }
    
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  // Pre-test view
  if (!testStarted) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="max-w-4xl mx-auto"
      >
        <Card className="border-2">
          <CardHeader>
            <h1 className="text-3xl font-bold mb-2">
              Full-Length <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Mock Test</span>
            </h1>
            <p className="text-muted-foreground">Simulate the real CLAT exam experience</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-[#ff9500]/10 border-2 border-primary/20 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="text-2xl">📋</span>
                Test Instructions
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Badge>1</Badge>
                  <span>Total Questions: <strong>150</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge>2</Badge>
                  <span>Duration: <strong>2 Hours (120 minutes)</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge>3</Badge>
                  <span>Marking Scheme: <strong>+4 for correct, -1 for wrong</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge>4</Badge>
                  <span>Sections: Legal Aptitude, Logical Reasoning, English, Current Affairs, Quantitative</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge>5</Badge>
                  <span>Your progress will be <strong>auto-saved</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge>6</Badge>
                  <span>Test will <strong>auto-submit</strong> when time expires</span>
                </li>
              </ul>
            </div>

            <div className="bg-muted/50 rounded-xl p-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">💡</span>
                Tips for Success
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Read questions carefully before answering</li>
                <li>• Manage your time: ~48 seconds per question</li>
                <li>• Skip difficult questions and come back later</li>
                <li>• Review all answers before final submission</li>
              </ul>
            </div>

            <Button 
              onClick={startTest} 
              size="lg" 
              className="w-full bg-gradient-to-r from-primary to-[#ff9500] text-lg h-14"
            >
              🚀 Start Mock Test
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Post-test results view
  if (testCompleted && results) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="max-w-4xl mx-auto space-y-6"
      >
        <Card className="border-2">
          <CardHeader>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <span className="text-4xl">🎉</span>
              Test Completed!
            </h1>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg border-2 bg-gradient-to-br from-primary/10 to-transparent">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                  {results.score}
                </div>
                <div className="text-xs text-muted-foreground mt-1">Total Score</div>
              </div>
              <div className="text-center p-4 rounded-lg border-2 bg-gradient-to-br from-green-500/10 to-transparent">
                <div className="text-3xl font-bold text-green-600">
                  {results.correct}
                </div>
                <div className="text-xs text-muted-foreground mt-1">Correct</div>
              </div>
              <div className="text-center p-4 rounded-lg border-2 bg-gradient-to-br from-red-500/10 to-transparent">
                <div className="text-3xl font-bold text-red-600">
                  {results.wrong}
                </div>
                <div className="text-xs text-muted-foreground mt-1">Wrong</div>
              </div>
              <div className="text-center p-4 rounded-lg border-2 bg-gradient-to-br from-[#ff9500]/10 to-transparent">
                <div className="text-3xl font-bold text-[#ff9500]">
                  {results.percentage}%
                </div>
                <div className="text-xs text-muted-foreground mt-1">Percentage</div>
              </div>
            </div>

            <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span>Unanswered Questions:</span>
                <span className="font-semibold">{results.unanswered}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Time Taken:</span>
                <span className="font-semibold">{formatTime(results.timeTaken)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Completed At:</span>
                <span className="font-semibold">
                  {new Date(results.completedAt).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button 
                onClick={() => window.location.reload()} 
                className="flex-1 bg-gradient-to-r from-primary to-[#ff9500]"
              >
                Take Another Test
              </Button>
              <Button variant="outline" asChild className="flex-1">
                <a href="/progress">View Detailed Stats</a>
              </Button>
            </div>

            <Button variant="outline" asChild className="w-full">
              <a href="/leaderboard">🏆 View Leaderboard</a>
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Active test view
  return (
    <div className="max-w-7xl mx-auto">
      {/* Top Bar */}
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-base px-4 py-2">
              Q {currentIndex + 1} / {questions.length}
            </Badge>
            <Badge variant="outline" className="text-base px-4 py-2">
              Answered: {answeredCount}
            </Badge>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge 
              variant={timeLeft < 600 ? "destructive" : "default"}
              className="text-lg px-4 py-2"
            >
              ⏱ {formatTime(timeLeft)}
            </Badge>
            <Button 
              variant="destructive"
              onClick={() => setShowSubmitDialog(true)}
            >
              Submit Test
            </Button>
          </div>
        </div>
        
        <Progress value={progress} className="mt-3 h-2" />
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Question Panel */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-gradient-to-r from-primary to-[#ff9500]">
                      {currentQuestion?.subject}
                    </Badge>
                    <Badge variant="outline">{currentQuestion?.difficulty}</Badge>
                  </div>
                  <CardTitle className="text-lg leading-relaxed">
                    {currentQuestion?.question}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {currentQuestion && Object.entries(currentQuestion.options).map(([key, value]) => {
                    const isSelected = answers[currentQuestion.id] === key;
                    
                    return (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleAnswer(currentQuestion.id, key)}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <span className="font-bold mr-3">{key}.</span>
                        <span>{value}</span>
                      </motion.button>
                    );
                  })}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6 gap-4">
            <Button
              variant="outline"
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="flex-1 md:flex-none"
            >
              ← Previous
            </Button>
            
            <Button
              variant="outline"
              onClick={() => handleAnswer(currentQuestion?.id, null)}
              disabled={!answers[currentQuestion?.id]}
            >
              Clear Answer
            </Button>

            <Button
              onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={currentIndex === questions.length - 1}
              className="flex-1 md:flex-none bg-gradient-to-r from-primary to-[#ff9500]"
            >
              Next →
            </Button>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="lg:col-span-1">
          <Card className="sticky top-32">
            <CardHeader>
              <CardTitle className="text-base">Question Navigator</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2 max-h-[500px] overflow-y-auto">
                {questions.map((q, index) => {
                  const isAnswered = !!answers[q.id];
                  const isCurrent = index === currentIndex;
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(index)}
                      className={`aspect-square rounded-lg border-2 text-sm font-medium transition-all ${
                        isCurrent
                          ? "border-primary bg-primary text-white scale-110"
                          : isAnswered
                          ? "border-green-500 bg-green-500/20 text-green-700"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2 text-xs pt-4 border-t">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded border-2 border-green-500 bg-green-500/20"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded border-2 border-border"></div>
                  <span>Not Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded border-2 border-primary bg-primary"></div>
                  <span>Current</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Submit Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Test?</DialogTitle>
            <DialogDescription>
              You have answered {answeredCount} out of {questions.length} questions.
              {questions.length - answeredCount > 0 && (
                <span className="block mt-2 text-destructive">
                  {questions.length - answeredCount} questions are unanswered.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
              Continue Test
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => handleSubmitTest(false)}
              className="bg-gradient-to-r from-primary to-[#ff9500]"
            >
              Submit Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
