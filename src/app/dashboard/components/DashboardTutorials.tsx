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
    id: "453c5be8858e4d99b5e9fd35a7111aec",
    title: "Assignment Management",
    description: "Create and manage assignments for your students.",
  },
];

const STUDENT_TUTORIALS: ITutorial[] = [
  {
    id: "680d90761c904fbb841971963d646ca9",
    title: "Student Attendance",
    description: "View and track your attendance for each session.",
  },
  {
    id: "8106fde6970d44208c8b159b99ed573c",
    title: "Student Profile, Enrolment & Assignment",
    description:
      "Set up your profile, enrol on a track and submit your assignments.",
  },
];

interface DashboardTutorialsProps {
  isInstructor: boolean;
}

export default function DashboardTutorials({
  isInstructor,
}: DashboardTutorialsProps) {
  const [activeTutorial, setActiveTutorial] = useState<ITutorial | null>(null);

  const tutorials = isInstructor ? INSTRUCTOR_TUTORIALS : STUDENT_TUTORIALS;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-[#00284F]">
          {isInstructor ? "Instructor Tutorials" : "Getting Started"}
        </h3>
        <p className="text-sm text-gray-500">
          {isInstructor
            ? "Short walkthroughs of the tools in your instructor portal."
            : "Short walkthroughs of the tools in your student dashboard."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {tutorials.map((tutorial) => (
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
