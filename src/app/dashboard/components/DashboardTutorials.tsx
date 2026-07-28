"use client";

import React, { useState } from "react";
import { PlayCircle } from "lucide-react";
import TutorialVideoModal, { ITutorial } from "./TutorialVideoModal";

const INSTRUCTOR_TUTORIALS: ITutorial[] = [
  {
    id: "11feb30d622e4329a1246b006975435c",
    title: "Instructor Profile & Module Progress",
    description: "Set up your profile and keep module progress up to date.",
  },
  {
    id: "4ca3fc6ad8c641daa1c33dc0e58a7919",
    title: "Attendance Management",
    description: "Record and manage attendance for your sessions.",
  },
  {
    id: "680d90761c904fbb841971963d646ca9",
    title: "Student Attendance",
    description: "See how students view and track their own attendance.",
  },
  {
    id: "8106fde6970d44208c8b159b99ed573c",
    title: "Student Profile, Enrolment & Assignment",
    description:
      "Walk through the student side of profiles, enrolment and assignments.",
  },
];

export default function InstructorTutorials() {
  const [activeTutorial, setActiveTutorial] = useState<ITutorial | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-[#00284F]">
          Instructor Tutorials
        </h3>
        <p className="text-sm text-gray-500">
          Short walkthroughs of the tools in your instructor portal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {INSTRUCTOR_TUTORIALS.map((tutorial) => (
          <button
            key={tutorial.id}
            type="button"
            onClick={() => setActiveTutorial(tutorial)}
            className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-5 shadow-sm hover:shadow-md transition-all text-left w-full"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center shrink-0">
              <PlayCircle className="text-teal" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#00284F]">
                {tutorial.title}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {tutorial.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      <TutorialVideoModal
        isOpen={!!activeTutorial}
        onClose={() => setActiveTutorial(null)}
        tutorial={activeTutorial}
      />
    </div>
  );
}
