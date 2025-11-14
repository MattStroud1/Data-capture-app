'use client';

import { useState } from 'react';
import { Module2Data, BehavioralResponse } from '@/lib/types';

interface Module2Props {
  onComplete: (data: Module2Data) => void;
}

export default function Module2({ onComplete }: Module2Props) {
  const [taskIndex, setTaskIndex] = useState(0);
  const [responses, setResponses] = useState<BehavioralResponse[]>([]);
  const [startTime] = useState(Date.now());

  const tasks = [
    // Risk tasks
    {
      type: 'risk',
      id: 'risk_1',
      title: 'Risk Game',
      question: 'Which would you prefer?',
      icon: '🎲',
      options: [
        { id: 'A', label: '10 points for sure', subtext: '100% guaranteed' },
        { id: 'B', label: '25 points or nothing', subtext: '50% chance each' },
      ],
    },
    {
      type: 'risk',
      id: 'risk_2',
      title: 'Risk Game',
      question: 'Which would you prefer?',
      icon: '🎲',
      options: [
        { id: 'A', label: '15 points for sure', subtext: '100% guaranteed' },
        { id: 'B', label: '40 points or nothing', subtext: '50% chance each' },
      ],
    },
    {
      type: 'risk',
      id: 'risk_3',
      title: 'Risk Game',
      question: 'Which would you prefer?',
      icon: '🎲',
      options: [
        { id: 'A', label: '20 points for sure', subtext: '100% guaranteed' },
        { id: 'B', label: '35 points or nothing', subtext: '50% chance each' },
      ],
    },
    // Risk with loss
    {
      type: 'risk_loss',
      id: 'risk_loss_1',
      title: 'Risk Game',
      question: 'Which would you choose?',
      icon: '⚖️',
      options: [
        { id: 'A', label: 'Keep your 20 points', subtext: 'No risk' },
        { id: 'B', label: 'Risk for 30 or lose 10', subtext: '50% chance each' },
      ],
    },
    // Time preference - short horizon
    {
      type: 'time_short',
      id: 'time_1',
      title: 'Time Game',
      question: 'Which would you prefer?',
      icon: '⏰',
      options: [
        { id: 'A', label: '10 points today', subtext: 'Immediate' },
        { id: 'B', label: '13 points in 2 weeks', subtext: '14 days wait' },
      ],
    },
    {
      type: 'time_short',
      id: 'time_2',
      title: 'Time Game',
      question: 'Which would you prefer?',
      icon: '⏰',
      options: [
        { id: 'A', label: '15 points today', subtext: 'Immediate' },
        { id: 'B', label: '20 points in 1 week', subtext: '7 days wait' },
      ],
    },
    // Time preference - long horizon
    {
      type: 'time_long',
      id: 'time_3',
      title: 'Time Game',
      question: 'Which would you prefer?',
      icon: '📅',
      options: [
        { id: 'A', label: '10 points today', subtext: 'Immediate' },
        { id: 'B', label: '20 points in 3 months', subtext: '90 days wait' },
      ],
    },
    {
      type: 'time_long',
      id: 'time_4',
      title: 'Time Game',
      question: 'Which would you prefer?',
      icon: '📅',
      options: [
        { id: 'A', label: '15 points today', subtext: 'Immediate' },
        { id: 'B', label: '35 points in 6 months', subtext: '180 days wait' },
      ],
    },
    // Sharing game
    {
      type: 'sharing',
      id: 'sharing_1',
      title: 'Sharing Game',
      question: 'You have 20 coins to split with another resident. How would you divide them?',
      icon: '🤝',
      options: [
        { id: '16/4', label: '16 for you, 4 for them', subtext: 'Keep most' },
        { id: '12/8', label: '12 for you, 8 for them', subtext: 'Share some' },
        { id: '10/10', label: '10 for you, 10 for them', subtext: 'Equal split' },
        { id: '8/12', label: '8 for you, 12 for them', subtext: 'Give more' },
      ],
    },
    {
      type: 'sharing',
      id: 'sharing_2',
      title: 'Sharing Game',
      question: 'You have 30 coins to split. How would you divide them?',
      icon: '🤝',
      options: [
        { id: '24/6', label: '24 for you, 6 for them', subtext: 'Keep most' },
        { id: '18/12', label: '18 for you, 12 for them', subtext: 'Share some' },
        { id: '15/15', label: '15 for you, 15 for them', subtext: 'Equal split' },
        { id: '12/18', label: '12 for you, 18 for them', subtext: 'Give more' },
      ],
    },
    // Cooperation
    {
      type: 'cooperation',
      id: 'coop_1',
      title: 'Community Game',
      question: 'You can contribute to a community project. Everyone benefits if people contribute.',
      icon: '🏘️',
      options: [
        { id: 'A', label: 'Keep your resources', subtext: 'No contribution' },
        { id: 'B', label: 'Contribute half', subtext: 'Medium investment' },
        { id: 'C', label: 'Contribute all', subtext: 'Maximum benefit for all' },
      ],
    },
    // Trust
    {
      type: 'trust',
      id: 'trust_1',
      title: 'Trust Game',
      question: 'You can send coins to a partner who can triple them and send some back. How much do you send?',
      icon: '🤲',
      options: [
        { id: 'A', label: 'Send 5 coins', subtext: 'Low trust' },
        { id: 'B', label: 'Send 10 coins', subtext: 'Medium trust' },
        { id: 'C', label: 'Send 15 coins', subtext: 'High trust' },
      ],
    },
    // Norm sensitivity
    {
      type: 'norm',
      id: 'norm_1',
      title: 'Community Choice',
      question: 'Most people in your city choose Option B. Which do you prefer?',
      icon: '👥',
      note: 'Both options give you 10 points',
      options: [
        { id: 'A', label: 'Option A', subtext: 'Less common choice' },
        { id: 'NORM', label: 'Option B', subtext: 'What most people choose' },
      ],
    },
    {
      type: 'norm',
      id: 'norm_2',
      title: 'Community Choice',
      question: 'Most people in your neighborhood choose Option A. Which do you prefer?',
      icon: '👥',
      note: 'Both options give you 15 points',
      options: [
        { id: 'NORM', label: 'Option A', subtext: 'What most people choose' },
        { id: 'B', label: 'Option B', subtext: 'Less common choice' },
      ],
    },
    // Framing
    {
      type: 'framing',
      id: 'frame_1',
      title: 'Decision',
      question: 'Choose one option:',
      icon: '🎯',
      options: [
        { id: 'A', label: 'Save 15 out of 20 points', subtext: 'Positive frame' },
        { id: 'B', label: 'Try a different approach', subtext: '' },
      ],
    },
    {
      type: 'framing',
      id: 'frame_2',
      title: 'Decision',
      question: 'Choose one option:',
      icon: '🎯',
      options: [
        { id: 'A', label: 'Lose 5 out of 20 points', subtext: 'Negative frame (same as before)' },
        { id: 'B', label: 'Try a different approach', subtext: '' },
      ],
    },
  ];

  const currentTask = tasks[taskIndex];

  const handleChoice = (choiceId: string) => {
    const responseTime = Date.now() - startTime;

    const newResponse: BehavioralResponse = {
      task_type: currentTask.type,
      task_id: currentTask.id,
      choice: choiceId,
      response_time_ms: responseTime,
    };

    const updatedResponses = [...responses, newResponse];
    setResponses(updatedResponses);

    setTimeout(() => {
      if (taskIndex < tasks.length - 1) {
        setTaskIndex(taskIndex + 1);
      } else {
        onComplete({ responses: updatedResponses });
      }
    }, 300);
  };

  const progress = ((taskIndex + 1) / tasks.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Behavior Mini-Games
        </h2>
        <p className="text-gray-600">
          Task {taskIndex + 1} of {tasks.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
          <div
            className="bg-secondary h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <div className="text-5xl text-center mb-4">{currentTask.icon}</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
          {currentTask.title}
        </h3>
        <p className="text-gray-700 text-center mb-6">{currentTask.question}</p>
        {currentTask.note && (
          <p className="text-sm text-gray-500 text-center mb-4 italic">
            {currentTask.note}
          </p>
        )}

        <div className="grid gap-4 max-w-lg mx-auto">
          {currentTask.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleChoice(option.id)}
              className="p-5 text-left border-2 border-gray-200 rounded-lg transition-all hover:border-secondary hover:bg-cyan-50 hover:shadow-md active:scale-98"
            >
              <div className="font-semibold text-gray-900 mb-1">
                {option.label}
              </div>
              {option.subtext && (
                <div className="text-sm text-gray-600">{option.subtext}</div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center">
        <span className="text-sm text-gray-500">
          {taskIndex + 1} / {tasks.length}
        </span>
      </div>
    </div>
  );
}
