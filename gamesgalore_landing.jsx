import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, Star, Gamepad2, Globe2, Zap, Gamepad } from "lucide-react";

export default function GamesGaloreLanding() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-800 via-gray-900 to-black text-white overflow-hidden">
      {/* Animated Background with Larger Icons & Neon Pulse */}
      <motion.div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-500 opacity-50 drop-shadow-[0_0_8px_#3b82f6]"
            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 12 + Math.random() * 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Gamepad className="w-12 h-12" />
          </motion.div>
        ))}
      </motion.div>

      {/* Hero Section */}
      <section className="relative text-center py-20 px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-4 text-blue-400 drop-shadow-[0_0_10px_#3b82f6]"
        >
          Power Up Your Fun!
        </motion.h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-300">
          GamesGalore delivers action-packed, addicting games designed for the guys who love to play and compete.
        </p>
        <div className="flex justify-center gap-4">
          <Button className="group relative bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-lg transition duration-300 overflow-hidden">
            <span className="relative z-10">Download on App Store</span>
            <span className="absolute inset-0 rounded-2xl bg-blue-400 opacity-0 group-hover:opacity-100 blur-md transition duration-300"></span>
          </Button>
          <Button className="group relative bg-green-600 text-white px-6 py-3 rounded-2xl shadow-lg transition duration-300 overflow-hidden">
            <span className="relative z-10">Get it on Google Play</span>
            <span className="absolute inset-0 rounded-2xl bg-green-400 opacity-0 group-hover:opacity-100 blur-md transition duration-300"></span>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="relative grid md:grid-cols-4 gap-6 px-6 py-16 max-w-6xl mx-auto z-10">
        {[
          { icon: Gamepad2, title: "Action & Arcade", text: "High-energy games for endless thrills." },
          { icon: Zap, title: "Fast-Paced Fun", text: "Quick to learn, hard to put down." },
          { icon: Globe2, title: "Multiplayer Ready", text: "Challenge your friends worldwide." },
          { icon: Smartphone, title: "Fresh Drops", text: "New games and levels every month." },
        ].map((f, i) => (
          <Card key={i} className="bg-gray-800/80 backdrop-blur-lg border border-blue-600 rounded-2xl shadow-xl">
            <CardContent className="text-center p-6">
              <f.icon className="w-10 h-10 mx-auto text-blue-400 mb-4 drop-shadow-[0_0_8px_#3b82f6] animate-pulse" />
              <h3 className="font-semibold text-xl mb-2 text-blue-300">{f.title}</h3>
              <p className="text-sm text-gray-300">{f.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Showcase */}
      <section className="relative py-20 px-6 text-center bg-gray-900/80 z-10">
        <h2 className="text-4xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_8px_#3b82f6]">See the Action</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-xl border border-blue-700">
              <img src={`/screenshots/game${i}.jpg`} alt={`Game ${i}`} className="w-full h-72 object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="relative py-20 px-6 max-w-3xl mx-auto text-center z-10">
        <h2 className="text-4xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_8px_#3b82f6]">About GamesGalore</h2>
        <p className="text-lg text-gray-300">
          At GamesGalore, we build bold, exciting, and competitive games for players who want adrenaline and fun. Whether you’re into shooters, arcade battles, or strategy, we’ve got you covered.
        </p>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-6 bg-blue-900/60 z-10">
        <h2 className="text-4xl font-bold text-center mb-10 text-blue-300 drop-shadow-[0_0_8px_#3b82f6]">What Players Say</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            { text: "Finally, games that keep me hooked for hours!", author: "Mike D." },
            { text: "Perfect mix of fun and challenge.", author: "Chris P." },
          ].map((review, i) => (
            <Card key={i} className="bg-gray-800/80 border border-blue-700 rounded-2xl shadow-xl">
              <CardContent className="p-6">
                <Star className="w-6 h-6 text-yellow-400 mb-2 drop-shadow-[0_0_6px_#facc15] animate-pulse" />
                <p className="italic mb-2 text-gray-200">“{review.text}”</p>
                <span className="text-sm text-gray-400">- {review.author}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 text-center z-10">
        <h2 className="text-4xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_8px_#3b82f6]">Start Playing Today</h2>
        <div className="flex justify-center gap-4">
          <Button className="group relative bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-lg transition duration-300 overflow-hidden">
            <span className="relative z-10">Download on App Store</span>
            <span className="absolute inset-0 rounded-2xl bg-blue-400 opacity-0 group-hover:opacity-100 blur-md transition duration-300"></span>
          </Button>
          <Button className="group relative bg-green-600 text-white px-6 py-3 rounded-2xl shadow-lg transition duration-300 overflow-hidden">
            <span className="relative z-10">Get it on Google Play</span>
            <span className="absolute inset-0 rounded-2xl bg-green-400 opacity-0 group-hover:opacity-100 blur-md transition duration-300"></span>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 text-center text-sm text-gray-500 z-10">
        <p>© {new Date().getFullYear()} GamesGalore. All Rights Reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Contact</a>
          <a href="#" className="hover:underline">Social Media</a>
        </div>
      </footer>
    </div>
  );
}
