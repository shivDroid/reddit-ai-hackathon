"use client"

interface LoadingAnimationProps {
  phase: number
}

export default function LoadingAnimation({ phase }: LoadingAnimationProps) {
  if (phase === 2) {
    return (
      <div className="fixed inset-0 z-10 flex">
        {/* Vertical MICROFOX text */}
        <div className="absolute left-16 top-1/2 transform -translate-y-1/2">
          <div className="flex flex-col space-y-2 text-8xl font-bold tracking-wider">
            {"MICROFOX".split("").map((letter, index) => (
              <div
                key={index}
                className="text-white animate-fade-in-up"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: "both",
                }}
              >
                {letter}
              </div>
            ))}
          </div>
        </div>

        {/* Center content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center animate-fade-in" style={{ animationDelay: "1s", animationFillMode: "both" }}>
            <div className="text-2xl tracking-widest mb-4">MARCH 15-17, 2024</div>
            <div className="text-lg tracking-wider text-gray-400">VIRTUAL & GLOBAL</div>
            <div className="mt-8 text-lg">Registration opens soon.</div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
