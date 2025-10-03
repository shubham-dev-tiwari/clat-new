"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function StudyGroupsPage() {
  const [myGroups, setMyGroups] = useState([
    {
      id: 1,
      name: "Legal Eagles 2026",
      members: 45,
      description: "Focused on Constitutional & Criminal Law",
      activity: "Very Active",
      joined: true,
      targetScore: 120,
      avgScore: 108,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "Logic Masters",
      members: 32,
      description: "Solving puzzles and logical reasoning daily",
      activity: "Active",
      joined: true,
      targetScore: 115,
      avgScore: 95,
      color: "from-purple-500 to-pink-500"
    },
  ]);

  const [availableGroups, setAvailableGroups] = useState([
    {
      id: 3,
      name: "Current Affairs Hub",
      members: 78,
      description: "Daily discussions on latest news & GK",
      activity: "Very Active",
      joined: false,
      targetScore: 125,
      avgScore: 112,
      color: "from-orange-500 to-red-500"
    },
    {
      id: 4,
      name: "English Enthusiasts",
      members: 56,
      description: "Vocabulary, grammar & comprehension practice",
      activity: "Moderate",
      joined: false,
      targetScore: 118,
      avgScore: 105,
      color: "from-green-500 to-emerald-500"
    },
  ]);

  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: "",
    description: "",
    targetScore: 120
  });

  const handleJoinGroup = (groupId) => {
    const group = availableGroups.find(g => g.id === groupId);
    if (group) {
      setMyGroups([...myGroups, { ...group, joined: true }]);
      setAvailableGroups(availableGroups.filter(g => g.id !== groupId));
    }
  };

  const handleCreateGroup = () => {
    if (!newGroup.name || !newGroup.description) return;

    const group = {
      id: Date.now(),
      name: newGroup.name,
      members: 1,
      description: newGroup.description,
      activity: "New",
      joined: true,
      targetScore: newGroup.targetScore,
      avgScore: 0,
      color: "from-primary to-[#ff9500]"
    };

    setMyGroups([group, ...myGroups]);
    setNewGroup({ name: "", description: "", targetScore: 120 });
    setShowCreateGroup(false);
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
              Study <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Groups</span>
            </h1>
            <p className="text-muted-foreground">
              Learn together, grow together with peer study groups
            </p>
          </div>
          <Button 
            onClick={() => setShowCreateGroup(!showCreateGroup)}
            className="bg-gradient-to-r from-primary to-[#ff9500]"
          >
            {showCreateGroup ? "Cancel" : "+ Create Group"}
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Groups Joined", value: myGroups.length, icon: "👥" },
          { label: "Total Members", value: myGroups.reduce((sum, g) => sum + g.members, 0), icon: "🎓" },
          { label: "Active Discussions", value: "23", icon: "💬" },
          { label: "Group Rank", value: "#12", icon: "🏆" },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeIn}>
            <Card className="border-2 hover:border-primary/30 transition-all">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create Group Form */}
      <AnimatePresence>
        {showCreateGroup && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle>Create New Study Group</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Group Name</label>
                  <Input
                    placeholder="e.g., CLAT Toppers 2026"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({...newGroup, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <Textarea
                    placeholder="What's the focus of this group?"
                    rows={3}
                    value={newGroup.description}
                    onChange={(e) => setNewGroup({...newGroup, description: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Target Score</label>
                  <Input
                    type="number"
                    placeholder="120"
                    value={newGroup.targetScore}
                    onChange={(e) => setNewGroup({...newGroup, targetScore: parseInt(e.target.value)})}
                  />
                </div>

                <Button 
                  onClick={handleCreateGroup}
                  className="w-full bg-gradient-to-r from-primary to-[#ff9500]"
                  disabled={!newGroup.name || !newGroup.description}
                >
                  Create Group
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* My Groups */}
      <motion.div variants={fadeIn}>
        <h2 className="text-2xl font-semibold mb-4">My Groups ({myGroups.length})</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {myGroups.map((group, i) => (
            <motion.div
              key={group.id}
              variants={fadeIn}
              custom={i}
            >
              <Card className={`border-2 hover:border-primary/30 transition-all bg-gradient-to-br ${group.color}/5`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{group.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{group.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{group.members} members</Badge>
                        <Badge className={group.activity === "Very Active" ? "bg-green-500" : ""}>
                          {group.activity}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-lg font-bold text-primary">{group.targetScore}</div>
                      <div className="text-xs text-muted-foreground">Target Score</div>
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-lg font-bold text-green-600">{group.avgScore}</div>
                      <div className="text-xs text-muted-foreground">Avg Score</div>
                    </div>
                  </div>

                  {/* Member Avatars */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex -space-x-2">
                      {[1,2,3,4,5].map((_, i) => (
                        <Avatar key={i} className="border-2 border-background">
                          <AvatarFallback className={`bg-gradient-to-r ${group.color} text-white text-xs`}>
                            U{i+1}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">+{group.members - 5} more</span>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" size="sm">
                      💬 Chat
                    </Button>
                    <Button className={`flex-1 bg-gradient-to-r ${group.color}`} size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Discover Groups */}
      <motion.div variants={fadeIn}>
        <h2 className="text-2xl font-semibold mb-4">Discover Groups</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {availableGroups.map((group, i) => (
            <motion.div
              key={group.id}
              variants={fadeIn}
              custom={i}
            >
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{group.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{group.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline">{group.members} members</Badge>
                    <Badge className={group.activity === "Very Active" ? "bg-green-500" : ""}>
                      {group.activity}
                    </Badge>
                  </div>

                  <Button 
                    onClick={() => handleJoinGroup(group.id)}
                    className="w-full bg-gradient-to-r from-primary to-[#ff9500]"
                    size="sm"
                  >
                    Join Group
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
