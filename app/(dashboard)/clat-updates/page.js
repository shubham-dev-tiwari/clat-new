"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const updates = [
  {
    id: 1,
    date: "Oct 1, 2025",
    title: "CLAT 2026 Registration Opens",
    description: "Consortium of NLUs has announced that CLAT 2026 registration will begin from October 15, 2025. Last date to apply is November 30, 2025.",
    type: "Important",
    icon: "📢",
    color: "from-red-500 to-orange-500"
  },
  {
    id: 2,
    date: "Sep 28, 2025",
    title: "New Pattern Updates for CLAT 2026",
    description: "CLAT 2026 will have revised pattern with more focus on comprehension-based questions. Legal reasoning section weightage increased to 35%.",
    type: "Pattern",
    icon: "📋",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    date: "Sep 25, 2025",
    title: "Supreme Court Landmark Judgment",
    description: "SC upholds validity of EWS quota in CLAT admissions. Important for current affairs preparation.",
    type: "Current Affairs",
    icon: "⚖️",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 4,
    date: "Sep 20, 2025",
    title: "Mock Test Schedule Announced",
    description: "Official CLAT mock tests will be conducted on Nov 15, Dec 1, and Dec 15. Registration opens soon.",
    type: "Mock Test",
    icon: "📝",
    color: "from-green-500 to-emerald-500"
  },
];

const importantDates = [
  { event: "Registration Opens", date: "Oct 15, 2025" },
  { event: "Registration Closes", date: "Nov 30, 2025" },
  { event: "Mock Test 1", date: "Nov 15, 2025" },
  { event: "Mock Test 2", date: "Dec 1, 2025" },
  { event: "Mock Test 3", date: "Dec 15, 2025" },
  { event: "Admit Card Release", date: "Dec 20, 2025" },
  { event: "CLAT 2026 Exam", date: "Jan 5, 2026" },
  { event: "Result Declaration", date: "Jan 20, 2026" },
];

export default function CLATUpdatesPage() {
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
          CLAT <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Updates</span>
        </h1>
        <p className="text-muted-foreground">
          Latest news, notifications, and important dates for CLAT 2026
        </p>
      </motion.div>

      {/* Breaking News */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-primary bg-gradient-to-r from-primary/10 to-[#ff9500]/10">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🔴</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-red-600 animate-pulse">Live</Badge>
                  <span className="text-sm text-muted-foreground">Just Now</span>
                </div>
                <h3 className="text-xl font-bold mb-2">CLAT 2026 Registration Portal is Now Live!</h3>
                <p className="text-muted-foreground mb-4">
                  Official registration for CLAT 2026 has started. Apply before Nov 30, 2025. 
                  Don't miss the deadline!
                </p>
                <Button className="bg-gradient-to-r from-primary to-[#ff9500]">
                  Register Now →
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Updates */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div variants={fadeIn}>
            <h2 className="text-2xl font-semibold mb-4">Recent Updates</h2>
          </motion.div>

          {updates.map((update, i) => (
            <motion.div
              key={update.id}
              variants={fadeIn}
              custom={i}
            >
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{update.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`bg-gradient-to-r ${update.color}`}>
                          {update.type}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{update.date}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2">{update.title}</h3>
                      <p className="text-muted-foreground text-sm">{update.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Important Dates */}
        <div className="lg:col-span-1">
          <motion.div variants={fadeIn}>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Important Dates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {importantDates.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex justify-between items-start p-3 rounded-lg bg-muted/50 hover:bg-muted transition-all"
                    >
                      <div className="text-sm font-medium">{item.event}</div>
                      <div className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {item.date}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Subscribe to Updates */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-primary/20">
          <CardContent className="p-8 text-center">
            <div className="text-5xl mb-4">🔔</div>
            <h3 className="text-2xl font-bold mb-2">Never Miss an Update</h3>
            <p className="text-muted-foreground mb-6">
              Get instant notifications about CLAT registration, exam dates, results, and important news
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="bg-gradient-to-r from-primary to-[#ff9500]">
                Enable Notifications
              </Button>
              <Button variant="outline" asChild>
                <a href="https://chat.whatsapp.com/LTsnfbbbTXALF7hwwE4X3w" target="_blank" rel="noopener noreferrer">
                  Join WhatsApp Group
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
