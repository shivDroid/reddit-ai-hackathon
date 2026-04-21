"use client"

import { useState } from "react"

export default function MainContent() {
  const [activeSection, setActiveSection] = useState("about")

  const sections = {
    about: {
      title: "ABOUT",
      subtitle: "HACKATHON",
      content: `At the Reddit AI Marketing Hackathon, forward-thinking marketers unite to explore the untapped potential of Reddit and AI in modern marketing strategies.

The event brings together marketing professionals who believe Reddit and AI are underutilized marketing channels, providing hands-on experience with cutting-edge growth tools.

Experience the power of community-driven marketing combined with AI intelligence. Learn real strategies, generate actionable reports, and provide valuable product feedback.

Participation includes access to exclusive tools, mentorship from industry experts, and networking opportunities with like-minded marketing innovators.

The most innovative marketers are ready to be challenged by you.`,
    },
    theme: {
      title: "HACKATHON",
      subtitle: "THEME",
      content: `Master Reddit-first marketing strategies using AI-powered tools and analytics.

Use cutting-edge Reddit growth tools to experiment with real marketing strategies, generate comprehensive performance reports, and contribute to product development through hands-on feedback.

This hackathon focuses on practical application of Reddit marketing combined with AI automation to solve real-world growth challenges that will be revealed during the event.`,
    },
  }

  return (
    <div className="fixed inset-0 z-10 flex">
      {/* Vertical navigation */}
      <div className="absolute left-16 top-1/2 transform -translate-y-1/2">
        <div className="flex flex-col space-y-8 text-7xl font-bold tracking-wider">
          {Object.keys(sections).map((key) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`transform transition-all duration-300 hover:text-orange-400 ${
                activeSection === key ? "text-white" : "text-gray-600"
              }`}
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
              }}
            >
              {key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex items-center justify-center pl-48 pr-16">
        <div className="max-w-4xl">
          <div className="animate-fade-in">
            <div className="text-center mb-16">
              <h1 className="text-6xl font-bold tracking-widest mb-4">
                {sections[activeSection as keyof typeof sections].title}
              </h1>
              <h2 className="text-6xl font-bold tracking-widest text-orange-400">
                {sections[activeSection as keyof typeof sections].subtitle}
              </h2>
            </div>

            <div className="text-lg leading-relaxed text-gray-300 space-y-6 text-center max-w-3xl mx-auto">
              {sections[activeSection as keyof typeof sections].content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  {paragraph}
                </p>
              ))}
            </div>

            {activeSection === "about" && (
              <div className="mt-16 text-center">
                <button className="px-12 py-4 bg-orange-500 hover:bg-orange-600 text-black font-bold text-lg tracking-wider transition-colors duration-300">
                  REGISTER NOW
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
