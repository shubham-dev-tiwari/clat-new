"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Featured videos from iQuanta CLAT channel
const featuredVideos = [
  {
    id: "1",
    title: "CLAT 2026 Preparation Strategy - Complete Guide",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    duration: "15:32",
    views: "50K",
    category: "Strategy"
  },
  {
    id: "2", 
    title: "Legal Aptitude - Previous Year Questions Solved",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    duration: "22:45",
    views: "35K",
    category: "Legal"
  },
  {
    id: "3",
    title: "Logical Reasoning Tricks - Must Know Patterns",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    duration: "18:20",
    views: "42K",
    category: "Reasoning"
  },
];

const studyMaterials = [
  { name: "CLAT 2026 Syllabus", type: "PDF", size: "2.5 MB", icon: "📄" },
  { name: "Legal Aptitude Notes", type: "PDF", size: "5.2 MB", icon: "⚖️" },
  { name: "Current Affairs - Last 6 Months", type: "PDF", size: "8.1 MB", icon: "📰" },
  { name: "English Grammar Rules", type: "PDF", size: "3.4 MB", icon: "📝" },
];

export default function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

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
          Learning <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Resources</span>
        </h1>
        <p className="text-muted-foreground">
          Video lectures, study materials, and CLAT updates from experts
        </p>
      </motion.div>

      {/* YouTube Channel CTA */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 text-[200px] opacity-10">▶️</div>
          <CardContent className="p-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-red-600">YouTube</Badge>
                  <Badge variant="outline">Official Channel</Badge>
                </div>
                <h2 className="text-2xl font-bold mb-2">iQuanta CLAT Coaching</h2>
                <p className="text-muted-foreground mb-4">
                  Subscribe to our YouTube channel for daily CLAT tips, live sessions, 
                  solved questions, and expert guidance. Join 100K+ CLAT aspirants!
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button 
                    asChild 
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <a 
                      href="https://youtube.com/@clat_coaching_iquanta" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <span className="text-xl mr-2">▶️</span>
                      Subscribe on YouTube
                    </a>
                  </Button>
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <div className="font-bold">100K+</div>
                      <div className="text-muted-foreground text-xs">Subscribers</div>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <div>
                      <div className="font-bold">500+</div>
                      <div className="text-muted-foreground text-xs">Videos</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-auto">
                <div className="aspect-video w-full md:w-64 bg-muted rounded-lg flex items-center justify-center text-6xl">
                  ▶️
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Featured Videos */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Featured Video Lectures</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <a href="https://youtube.com/@clat_coaching_iquanta" target="_blank" rel="noopener noreferrer">
                  View All →
                </a>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {featuredVideos.map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a 
                    href="https://youtube.com/@clat_coaching_iquanta" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative overflow-hidden rounded-lg border-2 border-border group-hover:border-primary/50 transition-all">
                      <div className="aspect-video bg-muted flex items-center justify-center text-5xl relative">
                        ▶️
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-sm">Watch Now</span>
                        </div>
                      </div>
                      <div className="absolute top-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <div className="mt-2">
                      <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{video.views} views</span>
                        <span>•</span>
                        <Badge variant="outline" className="text-xs">{video.category}</Badge>
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Study Materials */}
      <motion.div variants={fadeIn}>
        <Card>
          <CardHeader>
            <CardTitle>Study Materials</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {studyMaterials.map((material, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 border-2 rounded-lg hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{material.icon}</div>
                    <div>
                      <div className="font-semibold">{material.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {material.type} • {material.size}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* WhatsApp Community */}
      <motion.div variants={fadeIn}>
        <Card className="border-2 border-green-500/20 bg-gradient-to-r from-green-500/10 via-transparent to-green-500/10">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-7xl">💬</div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                  <Badge className="bg-green-600">WhatsApp</Badge>
                  <Badge variant="outline">Active Community</Badge>
                </div>
                <h2 className="text-2xl font-bold mb-2">Join CLAT 2026 WhatsApp Group</h2>
                <p className="text-muted-foreground mb-4">
                  Connect with 10,000+ CLAT aspirants, share doubts, get instant updates, 
                  daily practice questions, and motivational content. Active 24/7!
                </p>
                <Button 
                  asChild 
                  className="bg-green-600 hover:bg-green-700"
                >
                  <a 
                    href="https://chat.whatsapp.com/LTsnfbbbTXALF7hwwE4X3w" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <span className="text-xl mr-2">💬</span>
                    Join WhatsApp Group
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
