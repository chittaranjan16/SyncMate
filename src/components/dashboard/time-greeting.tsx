"use client";

import { useEffect, useState } from "react";

const morningMessages = [
  "Ready to conquer the day?",
  "Time to make things happen!",
  "Fresh start, fresh possibilities!",
  "Let's make today amazing!",
  "Your day is full of potential!",
  "Rise and shine, achiever!"
];

const afternoonMessages = [
  "Hope your day is going well!",
  "Keep the momentum going!",
  "You're doing great so far!",
  "Perfect time to check your progress!",
  "Halfway through - you've got this!",
  "Stay focused and energized!"
];

const eveningMessages = [
  "Time to wind down and reflect!",
  "What did you accomplish today?",
  "Evening planning session?",
  "Perfect time to organize tomorrow!",
  "Hope you had a productive day!",
  "Time to wrap up and relax!"
];

const nightMessages = [
  "Time to rest and recharge!",
  "Sweet dreams and good rest!",
  "Tomorrow brings new opportunities!",
  "You've earned your rest!",
  "Sleep well, wake up refreshed!",
  "Late night planning session?"
];

export function TimeGreeting() {
  const [greeting, setGreeting] = useState("");
  const [subText, setSubText] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const now = new Date();
      const hour = now.getHours();

      if (hour >= 5 && hour < 12) {
        setGreeting("🌅 Good Morning!");
        setSubText(morningMessages[Math.floor(Math.random() * morningMessages.length)]);
      } else if (hour >= 12 && hour < 17) {
        setGreeting("☀️ Good Afternoon!");
        setSubText(afternoonMessages[Math.floor(Math.random() * afternoonMessages.length)]);
      } else if (hour >= 17 && hour < 21) {
        setGreeting("🌆 Good Evening!");
        setSubText(eveningMessages[Math.floor(Math.random() * eveningMessages.length)]);
      } else {
        setGreeting("🌙 Good Night!");
        setSubText(nightMessages[Math.floor(Math.random() * nightMessages.length)]);
      }
    };

    updateGreeting();
    
    // Update greeting every minute
    const interval = setInterval(updateGreeting, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col">
      <div className="text-2xl font-bold text-foreground">
        {greeting}
      </div>
      <div className="text-sm text-muted-foreground mt-1 ml-10">
        {subText}
      </div>
    </div>
  );
}
