'use client';

import React from 'react';
import Image from 'next/image';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-blue-100 to-blue-200">
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-10 py-4 flex justify-end items-center shadow-md">
        <ul className="flex gap-10 text-lg font-semibold text-gray-800">
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Home</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">About</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Projects</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact</li>
        </ul>
      </nav>

      {/* Content */}
      <div className="p-10">
        {/* Top Row: DP + Name */}
        <div className="flex items-center gap-6">
          {/* Profile Picture */}
          <div className="w-28 h-28 relative rounded-full overflow-hidden border-4 border-blue-400 shadow-lg">
            <Image 
              src="/mypic.jpg" // <-- apni pic public folder me rakhna
              alt="Profile Picture"
              fill
              className="object-cover"
            />
          </div>

          {/* Name */}
          <h1 className="text-5xl font-bold text-blue-800">Sheeza Fatima</h1>
        </div>

        {/* About Paragraph */}
        <div className="mt-8 bg-white p-8 rounded-xl shadow-lg max-w-5xl">
          <h2 className="text-3xl font-semibold text-blue-700 mb-4">About Me</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            I am an enthusiastic AI Developer with a strong passion for creating
            intelligent solutions that solve real-world problems. My journey in
            artificial intelligence began with curiosity about how machines can
            think and learn like humans. Over time, I developed skills in machine
            learning, natural language processing, and deep learning frameworks.
            I love experimenting with new technologies, building innovative
            projects, and sharing knowledge with the community. As an AI
            developer, my mission is to design systems that not only automate
            tasks but also improve decision-making and add real value to people's
            lives. I believe AI has the power to transform industries, and I want
            to be part of that transformation. My focus is on writing clean,
            efficient code while also keeping ethical AI practices in mind.
            Learning never stops for me, and I continuously push myself to
            explore more advanced topics, collaborate with like-minded people,
            and contribute to open-source AI projects.
          </p>
        </div>
      </div>
    </div>
  );
}
