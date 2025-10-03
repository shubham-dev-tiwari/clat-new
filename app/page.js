"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function HomePage() {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center relative">
              <span className="text-white font-bold text-xl relative z-10">C</span>
              <div className="absolute inset-0 rounded-lg bg-primary animate-pulse opacity-50"></div>
            </div>
            <span className="font-bold text-xl">
              CLAT<span className="text-primary">Prep</span>
                - I<span className="text-primary">Quanta</span>
            </span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="relative group">
                <span className="relative z-10">Login</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-primary via-[#ff9500] to-primary bg-[length:200%_100%] animate-gradient relative overflow-hidden group">
                <span className="relative z-10">Get Started Free</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 -z-10">
          <motion.div 
            style={{ y: y1 }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#ff9500]/20 rounded-full blur-3xl"
          />
        </div>

        <motion.div 
          ref={heroRef}
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-4 pt-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div variants={fadeInUp}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 via-[#ff9500]/10 to-primary/10 border border-primary/20 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <span className="text-sm font-medium bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                    Join 10,000+ CLAT 2026 Aspirants
                  </span>
                </div>
              </motion.div>

              <motion.h1 
                variants={fadeInUp}
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              >
                Master{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-primary via-[#ff9500] to-primary bg-clip-text text-transparent">
                    CLAT 2026
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 9C70 3 130 3 198 9" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff8400" />
                        <stop offset="100%" stopColor="#ff9500" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                <br />
                with AI-Powered Prep
              </motion.h1>

              <motion.p 
                variants={fadeInUp}
                className="text-xl text-muted-foreground leading-relaxed"
              >
                Practice daily, track progress, and ace your CLAT exam with India's most 
                comprehensive AI-powered platform. <span className="text-primary font-semibold">5000+ questions</span>, 
                <span className="text-primary font-semibold"> 50+ mock tests</span>, and 
                <span className="text-primary font-semibold"> 24/7 AI support</span>.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-[#ff9500] hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 group">
                    <span className="flex items-center gap-2">
                      Start Free Practice
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                    Try Demo Account
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">5000+</div>
                  <div className="text-sm text-muted-foreground">Questions</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">10K+</div>
                  <div className="text-sm text-muted-foreground">Students</div>
                </div>
                <div className="h-12 w-px bg-border"></div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
              </motion.div>
            </div>

            {/* Right Visual - Floating Dashboard */}
            <motion.div 
              variants={fadeInUp}
              style={{ y: y1 }}
              className="relative"
            >
              <div className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl p-8 shadow-2xl">
                {/* Gradient border effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-[#ff9500] to-primary opacity-20 blur-xl"></div>
                
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Daily Progress</span>
                    <span className="text-xs text-muted-foreground">Today</span>
                  </div>
                  
                  {[
                    { name: "Legal Aptitude", value: 80 },
                    { name: "Logical Reasoning", value: 75 },
                    { name: "English Language", value: 85 }
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between text-sm">
                        <span>{item.name}</span>
                        <span className="font-semibold">{item.value}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 1, delay: 0.7 + i * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-[#ff9500] rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">🔥</span>
                        <div>
                          <div className="font-semibold">15 Day Streak</div>
                          <div className="text-xs text-muted-foreground">Keep it going!</div>
                        </div>
                      </div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">85%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <motion.div 
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -right-8 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-[#ff9500] opacity-20 blur-2xl"
              />
              <motion.div 
                animate={{ 
                  y: [0, 20, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -bottom-8 -left-8 w-32 h-32 rounded-2xl bg-gradient-to-br from-[#ff9500] to-primary opacity-20 blur-3xl"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs">Scroll to explore</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

            {/* Bento Box Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            ref={featuresRef}
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Features
              </span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                Excel
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools designed specifically for CLAT 2026 preparation
            </motion.p>
          </motion.div>

          {/* Bento Grid */}
          <motion.div 
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Feature Card 1 - Large */}
            <motion.div variants={fadeInUp} className="lg:col-span-2 lg:row-span-2">
              <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-[#ff9500]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-8 h-full flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[#ff9500] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">5000+ Practice Questions</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">
                    Comprehensive question bank covering all CLAT subjects with detailed solutions, 
                    explanations, and difficulty levels from easy to hard.
                  </p>
                  
                  {/* Mini stats */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
                    <div>
                      <div className="text-2xl font-bold text-primary">2000+</div>
                      <div className="text-xs text-muted-foreground">Legal</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">1500+</div>
                      <div className="text-xs text-muted-foreground">Reasoning</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">1500+</div>
                      <div className="text-xs text-muted-foreground">English</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Assistant</h3>
                  <p className="text-muted-foreground text-sm">
                    Get instant doubt clearing and personalized study tips powered by GPT-4.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#ff9500]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Full Mock Tests</h3>
                  <p className="text-muted-foreground text-sm">
                    Timed 2-hour mock tests that simulate the actual CLAT exam.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature Card 4 */}
            <motion.div variants={fadeInUp} className="lg:col-span-2">
              <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-6 h-full flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[#ff9500] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Advanced Analytics</h3>
                    <p className="text-muted-foreground text-sm">
                      Detailed progress tracking with subject-wise performance analysis, 
                      streak monitoring, and improvement insights.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature Card 5 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tl from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Smart Bookmarks</h3>
                  <p className="text-muted-foreground text-sm">
                    Save and organize important questions for quick revision.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Gradient Background */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#ff9500] to-primary opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              { value: "5000+", label: "Practice Questions", icon: "📚" },
              { value: "10,000+", label: "Active Students", icon: "👨‍🎓" },
              { value: "95%", label: "Success Rate", icon: "🎯" },
              { value: "24/7", label: "AI Support", icon: "🤖" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden"
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#ff9500] to-primary bg-[length:200%_100%] animate-gradient"></div>
            <div className="absolute inset-0 bg-black/20"></div>
            
            <div className="relative z-10 p-12 md:p-16 text-center text-white">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                Ready to Start Your CLAT Journey?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
              >
                Join thousands of successful students. Start practicing for free today!
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="/register">
                  <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-2xl">
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Try Demo Account
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-[#ff9500] flex items-center justify-center">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <span className="font-bold text-xl">
                  CLAT<span className="text-primary">Prep</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your trusted platform for CLAT 2026 preparation with AI-powered tools.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/practice" className="text-muted-foreground hover:text-primary transition">Practice</Link></li>
                <li><Link href="/daily-target" className="text-muted-foreground hover:text-primary transition">Daily Target</Link></li>
                <li><Link href="/real-test" className="text-muted-foreground hover:text-primary transition">Mock Tests</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://youtube.com/@clat_coaching_iquanta?si=z_U1QYcQpVYwpO9D" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">iQuanta YouTube</a></li>
                <li><Link href="/ai-assistant" className="text-muted-foreground hover:text-primary transition">AI Assistant</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2025 CLATPrep. All rights reserved. Built for CLAT 2026 aspirants </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

   
   
   
   
