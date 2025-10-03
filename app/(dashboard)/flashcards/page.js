"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const flashcardDecks = [
  {
    id: 1,
    name: "Constitutional Law Basics",
    cards: 50,
    mastered: 35,
    category: "Legal Aptitude",
    color: "from-blue-500 to-cyan-500",
    icon: "⚖️"
  },
  {
    id: 2,
    name: "Legal Maxims & Terms",
    cards: 40,
    mastered: 20,
    category: "Legal Aptitude",
    color: "from-purple-500 to-pink-500",
    icon: "📜"
  },
  {
    id: 3,
    name: "GK & Current Affairs",
    cards: 60,
    mastered: 45,
    category: "Current Affairs",
    color: "from-orange-500 to-red-500",
    icon: "📰"
  },
  {
    id: 4,
    name: "Vocabulary Builder",
    cards: 100,
    mastered: 75,
    category: "English Language",
    color: "from-green-500 to-emerald-500",
    icon: "📚"
  },
];

const sampleCards = [
  {
    front: "What is Article 32 of the Indian Constitution?",
    back: "Right to Constitutional Remedies - Allows citizens to approach Supreme Court for enforcement of fundamental rights. Dr. Ambedkar called it the 'Heart and Soul' of the Constitution."
  },
  {
    front: "Define 'Habeas Corpus'",
    back: "Latin for 'You shall have the body'. A writ that requires a person under arrest to be brought before a judge or into court to secure release unless lawful grounds are shown."
  },
  {
    front: "What does 'Ultra Vires' mean?",
    back: "Beyond the powers. Refers to acts by a corporation or company that are beyond the authority conferred by law or its charter."
  },
];

export default function FlashcardsPage() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState(new Set());

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = (known) => {
    if (known) {
      setMasteredCards(new Set([...masteredCards, currentCardIndex]));
    }
    
    if (currentCardIndex < sampleCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    } else {
      // Deck complete
      alert(`Deck complete! You mastered ${masteredCards.size + (known ? 1 : 0)}/${sampleCards.length} cards`);
      setSelectedDeck(null);
      setCurrentCardIndex(0);
      setMasteredCards(new Set());
    }
  };

  if (selectedDeck) {
    const currentCard = sampleCards[currentCardIndex];
    const progress = ((currentCardIndex + 1) / sampleCards.length) * 100;

    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="max-w-4xl mx-auto space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Studying Deck</h2>
            <p className="text-muted-foreground">Card {currentCardIndex + 1} of {sampleCards.length}</p>
          </div>
          <Button variant="outline" onClick={() => setSelectedDeck(null)}>
            Exit Deck
          </Button>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Flashcard */}
        <div className="perspective-1000 min-h-[400px] flex items-center justify-center">
          <motion.div
            className="relative w-full h-96 cursor-pointer"
            onClick={handleCardFlip}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front */}
            <Card className="absolute inset-0 backface-hidden border-4 border-primary bg-gradient-to-br from-primary/10 to-transparent">
              <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="text-6xl mb-6">❓</div>
                <h3 className="text-2xl font-bold mb-4">{currentCard.front}</h3>
                <p className="text-sm text-muted-foreground">Click to reveal answer</p>
              </CardContent>
            </Card>

            {/* Back */}
            <Card 
              className="absolute inset-0 backface-hidden border-4 border-green-500 bg-gradient-to-br from-green-500/10 to-transparent"
              style={{ transform: "rotateY(180deg)" }}
            >
              <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="text-6xl mb-6">💡</div>
                <p className="text-lg leading-relaxed">{currentCard.back}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleNext(false)}
            className="flex-1 max-w-xs"
          >
            😕 Need to Review
          </Button>
          <Button
            size="lg"
            onClick={() => handleNext(true)}
            className="flex-1 max-w-xs bg-gradient-to-r from-green-500 to-emerald-500"
          >
            ✅ Got It!
          </Button>
        </div>
      </motion.div>
    );
  }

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
          <span className="bg-gradient-to-r from-primary to-[#ff9500] bg-clip-text text-transparent">Flashcards</span>
        </h1>
        <p className="text-muted-foreground">
          Master CLAT concepts with spaced repetition flashcards
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Decks", value: flashcardDecks.length, icon: "📚" },
          { label: "Total Cards", value: flashcardDecks.reduce((sum, d) => sum + d.cards, 0), icon: "🃏" },
          { label: "Mastered", value: flashcardDecks.reduce((sum, d) => sum + d.mastered, 0), icon: "✅" },
          { label: "To Review", value: "75", icon: "📝" },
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

      {/* Decks */}
      <div className="grid md:grid-cols-2 gap-4">
        {flashcardDecks.map((deck, i) => {
          const percentage = (deck.mastered / deck.cards) * 100;
          
          return (
            <motion.div
              key={deck.id}
              variants={fadeIn}
              custom={i}
            >
              <Card className="border-2 hover:border-primary/30 transition-all cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{deck.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{deck.name}</h3>
                      <Badge variant="outline">{deck.category}</Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{deck.mastered}/{deck.cards} cards</span>
                    </div>
                    
                    <div className="relative">
                      <Progress value={percentage} className="h-2" />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className={`absolute top-0 left-0 h-2 rounded-full bg-gradient-to-r ${deck.color}`}
                      />
                    </div>

                    <Button
                      onClick={() => setSelectedDeck(deck.id)}
                      className={`w-full bg-gradient-to-r ${deck.color}`}
                      size="sm"
                    >
                      Study Deck
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
