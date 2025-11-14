'use client';

import { useState } from 'react';
import { Module3Data, ImageChoice } from '@/lib/types';

interface Module3Props {
  onComplete: (data: Module3Data) => void;
}

export default function Module3({ onComplete }: Module3Props) {
  const [pairIndex, setPairIndex] = useState(0);
  const [responses, setResponses] = useState<ImageChoice[]>([]);
  const [startTime] = useState(Date.now());

  // Image pairs for Big Five assessment
  // In production, replace these with actual image URLs
  const imagePairs = [
    // Openness
    {
      dimension: 'openness',
      pairId: 'open_1',
      question: 'Which scene feels more "you"?',
      optionA: {
        description: 'Traditional art gallery',
        placeholder: '🖼️ Classic paintings in ornate frames',
      },
      optionB: {
        description: 'Modern art installation',
        placeholder: '🎨 Abstract, experimental art space',
      },
    },
    {
      dimension: 'openness',
      pairId: 'open_2',
      question: 'Which activity appeals to you more?',
      optionA: {
        description: 'Reading a familiar genre',
        placeholder: '📖 Comfortable, predictable stories',
      },
      optionB: {
        description: 'Exploring new ideas',
        placeholder: '🚀 Novel concepts and philosophies',
      },
    },
    {
      dimension: 'openness',
      pairId: 'open_3',
      question: 'Which environment do you prefer?',
      optionA: {
        description: 'Organized workspace',
        placeholder: '🗂️ Everything in its place',
      },
      optionB: {
        description: 'Creative chaos',
        placeholder: '💡 Inspiration everywhere',
      },
    },
    // Conscientiousness
    {
      dimension: 'conscientiousness',
      pairId: 'consc_1',
      question: 'Which scene resonates with you?',
      optionA: {
        description: 'Spontaneous day out',
        placeholder: '🎪 Go with the flow',
      },
      optionB: {
        description: 'Planned itinerary',
        placeholder: '📋 Every detail organized',
      },
    },
    {
      dimension: 'conscientiousness',
      pairId: 'consc_2',
      question: 'Which workspace feels right?',
      optionA: {
        description: 'Flexible schedule',
        placeholder: '⏰ Work when inspired',
      },
      optionB: {
        description: 'Structured routine',
        placeholder: '📅 Disciplined schedule',
      },
    },
    {
      dimension: 'conscientiousness',
      pairId: 'consc_3',
      question: 'Which approach fits you better?',
      optionA: {
        description: 'Quick decisions',
        placeholder: '⚡ Trust your gut',
      },
      optionB: {
        description: 'Thorough analysis',
        placeholder: '🔍 Research everything',
      },
    },
    // Extraversion
    {
      dimension: 'extraversion',
      pairId: 'extra_1',
      question: 'Which scene feels more "you"?',
      optionA: {
        description: 'Quiet library',
        placeholder: '📚 Peaceful solitude',
      },
      optionB: {
        description: 'Busy party',
        placeholder: '🎉 Energy and people',
      },
    },
    {
      dimension: 'extraversion',
      pairId: 'extra_2',
      question: 'How would you prefer to spend an evening?',
      optionA: {
        description: 'Cozy night in',
        placeholder: '🏠 Recharge alone',
      },
      optionB: {
        description: 'Social gathering',
        placeholder: '👥 Connect with others',
      },
    },
    {
      dimension: 'extraversion',
      pairId: 'extra_3',
      question: 'Which workspace suits you?',
      optionA: {
        description: 'Private office',
        placeholder: '🚪 Focus in solitude',
      },
      optionB: {
        description: 'Open collaborative space',
        placeholder: '💬 Energy from others',
      },
    },
    // Agreeableness
    {
      dimension: 'agreeableness',
      pairId: 'agree_1',
      question: 'Which approach feels natural?',
      optionA: {
        description: 'Competitive challenge',
        placeholder: '🏆 Win and succeed',
      },
      optionB: {
        description: 'Collaborative project',
        placeholder: '🤝 Everyone wins together',
      },
    },
    {
      dimension: 'agreeableness',
      pairId: 'agree_2',
      question: 'Which interaction style fits you?',
      optionA: {
        description: 'Direct and frank',
        placeholder: '💪 Say it like it is',
      },
      optionB: {
        description: 'Diplomatic and kind',
        placeholder: '💝 Consider feelings first',
      },
    },
    {
      dimension: 'agreeableness',
      pairId: 'agree_3',
      question: 'Which scene appeals to you?',
      optionA: {
        description: 'Individual achievement',
        placeholder: '⭐ Personal excellence',
      },
      optionB: {
        description: 'Team success',
        placeholder: '👫 Collective harmony',
      },
    },
    // Neuroticism (emotional stability)
    {
      dimension: 'neuroticism',
      pairId: 'neuro_1',
      question: 'Which scene feels more relatable?',
      optionA: {
        description: 'Calm meditation',
        placeholder: '🧘 Always centered',
      },
      optionB: {
        description: 'Active processing',
        placeholder: '🤔 Mind always working',
      },
    },
    {
      dimension: 'neuroticism',
      pairId: 'neuro_2',
      question: 'How do you typically feel?',
      optionA: {
        description: 'Steady and relaxed',
        placeholder: '😌 Generally calm',
      },
      optionB: {
        description: 'Engaged and alert',
        placeholder: '😟 Emotionally responsive',
      },
    },
    {
      dimension: 'neuroticism',
      pairId: 'neuro_3',
      question: 'Which describes you better?',
      optionA: {
        description: 'Resilient under stress',
        placeholder: '💪 Bounce back quickly',
      },
      optionB: {
        description: 'Deeply feeling',
        placeholder: '💭 Process emotions fully',
      },
    },
  ];

  const currentPair = imagePairs[pairIndex];

  const handleChoice = (choice: 'A' | 'B') => {
    const responseTime = Date.now() - startTime;

    const newResponse: ImageChoice = {
      dimension: currentPair.dimension,
      pair_id: currentPair.pairId,
      choice,
      response_time_ms: responseTime,
    };

    const updatedResponses = [...responses, newResponse];
    setResponses(updatedResponses);

    setTimeout(() => {
      if (pairIndex < imagePairs.length - 1) {
        setPairIndex(pairIndex + 1);
      } else {
        onComplete({ responses: updatedResponses });
      }
    }, 300);
  };

  const progress = ((pairIndex + 1) / imagePairs.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Personality Assessment
        </h2>
        <p className="text-gray-600">
          Pair {pairIndex + 1} of {imagePairs.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
          <div
            className="bg-purple-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
          {currentPair.question}
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => handleChoice('A')}
            className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-gray-200 rounded-lg p-6 transition-all hover:border-primary hover:shadow-lg active:scale-98"
          >
            <div className="text-6xl mb-4 text-center">
              {currentPair.optionA.placeholder}
            </div>
            <h4 className="font-semibold text-gray-900 mb-2 text-center">
              {currentPair.optionA.description}
            </h4>
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-gray-300 group-hover:border-primary transition-colors"></div>
          </button>

          <button
            onClick={() => handleChoice('B')}
            className="group relative bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-gray-200 rounded-lg p-6 transition-all hover:border-primary hover:shadow-lg active:scale-98"
          >
            <div className="text-6xl mb-4 text-center">
              {currentPair.optionB.placeholder}
            </div>
            <h4 className="font-semibold text-gray-900 mb-2 text-center">
              {currentPair.optionB.description}
            </h4>
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-gray-300 group-hover:border-primary transition-colors"></div>
          </button>
        </div>

        <p className="text-sm text-gray-500 text-center mt-6">
          Choose the option that feels more natural to you
        </p>
      </div>

      <div className="text-center">
        <span className="text-sm text-gray-500">
          {pairIndex + 1} / {imagePairs.length}
        </span>
      </div>
    </div>
  );
}
