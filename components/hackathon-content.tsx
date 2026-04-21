"use client"

import { useState } from "react"

export default function HackathonContent() {
  const [currentSection, setCurrentSection] = useState("hero")

  const sections = {
    hero: {
      title: "REDDIT AI MARKETING HACKATHON",
      subtitle: "THE EVOLUTION OF MARKETING IS HERE",
      content:
        "Join the revolution where Reddit meets AI-powered marketing. This is your moment to master the untapped potential of Reddit as a marketing channel and harness AI tools that will define the future of growth marketing.",
    },
    about: {
      title: "ABOUT HACKATHON",
      content: `At the Reddit AI Marketing Hackathon, forward-thinking marketers unite to explore the untapped potential of Reddit and AI in modern marketing strategies.

The event brings together marketing professionals who believe Reddit and AI are underutilized marketing channels, providing hands-on experience with cutting-edge growth tools.

Experience the power of community-driven marketing combined with AI intelligence. Learn real strategies, generate actionable reports, and provide valuable product feedback while building a collaborative network of Reddit-first growth marketers.

Participation includes access to exclusive tools, mentorship from industry experts, and the opportunity to shape the future of marketing technology.

The most innovative marketers are ready to be challenged by you.`,
    },
    theme: {
      title: "HACKATHON THEME",
      content: `Master Reddit-first marketing strategies using AI-powered tools and analytics.

Experiment with real Reddit growth strategies, generate comprehensive performance reports, and contribute to the evolution of marketing technology through hands-on product feedback.

This is not just about learning tools - it's about pioneering the next generation of marketing methodologies.`,
    },
  }

  return (
    <div className="fixed inset-0" style={{ zIndex: 10 }}>
      {/* Vertical Navigation */}
      <div className="fixed left-8 top-1/2 transform -translate-y-1/2 z-20">
        <div className="flex flex-col space-y-8 text-6xl font-bold tracking-wider">
          {Object.keys(sections).map((key, index) => (
            <button
              key={key}
              onClick={() => setCurrentSection(key)}
              className={`transform rotate-0 transition-all duration-300 hover:text-orange-400 ${
                currentSection === key ? "text-white" : "text-gray-600"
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

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen pl-32 pr-16">
        <div className="max-w-4xl animate-fade-in">
          {currentSection === "hero" && (
            <div className="text-center space-y-8">
              <h1 className="text-6xl font-bold tracking-wider mb-8">{sections.hero.title}</h1>
              <h2 className="text-3xl text-orange-400 mb-12 tracking-wide">{sections.hero.subtitle}</h2>
              <p className="text-xl leading-relaxed text-gray-300 max-w-3xl mx-auto">{sections.hero.content}</p>
              <div className="mt-16 space-y-4">
                <div className="text-2xl font-bold">MARCH 15-17, 2024</div>
                <div className="text-lg text-gray-400">VIRTUAL & GLOBAL</div>
                <button className="mt-8 px-12 py-4 bg-orange-500 hover:bg-orange-600 text-black font-bold text-lg rounded-none transition-colors duration-300">
                  REGISTER NOW
                </button>
              </div>
            </div>
          )}

          {currentSection === "about" && (
            <div className="space-y-8 animate-slide-up">
              <h1 className="text-5xl font-bold tracking-wider mb-12 text-center">{sections.about.title}</h1>
              <div className="text-lg leading-relaxed text-gray-300 space-y-6">
                {sections.about.content.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {currentSection === "theme" && (
            <div className="space-y-8 animate-slide-up">
              <h1 className="text-5xl font-bold tracking-wider mb-12 text-center">{sections.theme.title}</h1>
              <div className="text-lg leading-relaxed text-gray-300 space-y-6">
                {sections.theme.content.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-12 p-8 border border-orange-400 bg-orange-400/10">
                <h3 className="text-2xl font-bold mb-4 text-orange-400">KEY FOCUS AREAS</h3>
                <ul className="space-y-3 text-lg">
                  <li>• Reddit community engagement strategies</li>
                  <li>• AI-powered content optimization</li>
                  <li>• Performance analytics and reporting</li>
                  <li>• Growth hacking methodologies</li>
                  <li>• Product feedback and iteration</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
