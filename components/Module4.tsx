'use client';

import { useState } from 'react';
import { Module4Data, ImageChoice } from '@/lib/types';

interface Module4Props {
  onComplete: (data: Module4Data) => void;
}

export default function Module4({ onComplete }: Module4Props) {
  const [pairIndex, setPairIndex] = useState(0);
  const [responses, setResponses] = useState<ImageChoice[]>([]);
  const [startTime] = useState(Date.now());

  // Built environment preference image pairs
  // In production, replace placeholders with actual street/building images
  const imagePairs = [
    // Biophilia
    {
      dimension: 'biophilia',
      pairId: 'bio_1',
      context: 'As your everyday home street',
      question: 'Where would you rather live?',
      optionA: {
        description: 'Street with abundant trees and greenery',
        placeholder: '🌳🏘️🌳 Tree-lined residential street',
      },
      optionB: {
        description: 'Similar street with minimal greenery',
        placeholder: '🏢🏘️🏢 Urban street, little vegetation',
      },
    },
    {
      dimension: 'biophilia',
      pairId: 'bio_2',
      context: 'For daily walking',
      question: 'Which route would you prefer?',
      optionA: {
        description: 'Path through park',
        placeholder: '🌲🚶🌲 Natural surroundings',
      },
      optionB: {
        description: 'Urban sidewalk',
        placeholder: '🏙️🚶🏙️ Built environment',
      },
    },
    // Hardscape tolerance
    {
      dimension: 'hardscape',
      pairId: 'hard_1',
      context: 'City center',
      question: 'Which environment feels comfortable?',
      optionA: {
        description: 'Highly urban plaza',
        placeholder: '🏛️ Stone, concrete, modern',
      },
      optionB: {
        description: 'Green urban square',
        placeholder: '🌿 Plants, water features',
      },
    },
    // Visual complexity
    {
      dimension: 'complexity',
      pairId: 'complex_1',
      context: 'Building facades',
      question: 'Which style appeals to you?',
      optionA: {
        description: 'Minimalist, simple design',
        placeholder: '▢ Clean lines, uniform',
      },
      optionB: {
        description: 'Complex, ornate details',
        placeholder: '❖ Decorative, varied',
      },
    },
    {
      dimension: 'complexity',
      pairId: 'complex_2',
      context: 'Architecture',
      question: 'Which building interests you more?',
      optionA: {
        description: 'Simple geometric forms',
        placeholder: '◻️ Modernist simplicity',
      },
      optionB: {
        description: 'Intricate architectural details',
        placeholder: '🏛️ Rich ornamentation',
      },
    },
    // Variety
    {
      dimension: 'variety',
      pairId: 'variety_1',
      context: 'Street character',
      question: 'Which street feels more appealing?',
      optionA: {
        description: 'Uniform building style',
        placeholder: '🏢🏢🏢 Consistent facades',
      },
      optionB: {
        description: 'Eclectic mix of styles',
        placeholder: '🏘️🏛️🏪 Varied architecture',
      },
    },
    // Outdoor openness
    {
      dimension: 'outdoor_openness',
      pairId: 'outdoor_1',
      context: 'Public space',
      question: 'Where would you prefer to spend time?',
      optionA: {
        description: 'Narrow street canyon',
        placeholder: '🏢|🏢 Enclosed by buildings',
      },
      optionB: {
        description: 'Wide open plaza',
        placeholder: '🏛️___🏛️ Spacious and open',
      },
    },
    {
      dimension: 'outdoor_openness',
      pairId: 'outdoor_2',
      context: 'Walking environment',
      question: 'Which feels more comfortable?',
      optionA: {
        description: 'Intimate alleyway',
        placeholder: '🏘️ Cozy, enclosed',
      },
      optionB: {
        description: 'Broad boulevard',
        placeholder: '🌳___🌳 Wide, expansive',
      },
    },
    // Indoor openness
    {
      dimension: 'indoor_openness',
      pairId: 'indoor_1',
      context: 'Home layout',
      question: 'Which interior do you prefer?',
      optionA: {
        description: 'Separate rooms with walls',
        placeholder: '🚪🛋️🚪 Defined spaces',
      },
      optionB: {
        description: 'Open-plan living',
        placeholder: '🛋️___🍳 Flowing spaces',
      },
    },
    {
      dimension: 'indoor_openness',
      pairId: 'indoor_2',
      context: 'Apartment style',
      question: 'Which layout suits you better?',
      optionA: {
        description: 'Cellular rooms',
        placeholder: '🚪🛏️🚪 Privacy & doors',
      },
      optionB: {
        description: 'Loft-style open space',
        placeholder: '🛋️🍽️ One large space',
      },
    },
    // Daylight
    {
      dimension: 'daylight',
      pairId: 'light_1',
      context: 'Window preference',
      question: 'Which room appeals to you?',
      optionA: {
        description: 'Cozy with smaller windows',
        placeholder: '🪟 Moderate natural light',
      },
      optionB: {
        description: 'Bright with floor-to-ceiling glass',
        placeholder: '🪟🪟🪟 Maximum daylight',
      },
    },
    // Views
    {
      dimension: 'views',
      pairId: 'view_1',
      context: 'From your home',
      question: 'Which view matters more?',
      optionA: {
        description: 'Close courtyard view',
        placeholder: '🏘️ Nearby, intimate',
      },
      optionB: {
        description: 'Distant panorama',
        placeholder: '🏔️ Long vista, expansive',
      },
    },
    // Density
    {
      dimension: 'density',
      pairId: 'density_1',
      context: 'Neighborhood feel',
      question: 'Where would you prefer to live?',
      optionA: {
        description: 'Low-density suburban',
        placeholder: '🏡___🏡 Spacious, spread out',
      },
      optionB: {
        description: 'High-density urban',
        placeholder: '🏢🏢🏢 Compact, bustling',
      },
    },
    // Buzz
    {
      dimension: 'buzz',
      pairId: 'buzz_1',
      context: 'Daily environment',
      question: 'Which atmosphere do you prefer?',
      optionA: {
        description: 'Quiet, residential calm',
        placeholder: '🏡🌳 Peaceful, serene',
      },
      optionB: {
        description: 'Lively, mixed-use buzz',
        placeholder: '🏪👥☕ Active, energetic',
      },
    },
    {
      dimension: 'buzz',
      pairId: 'buzz_2',
      context: 'Street life',
      question: 'What feels right to you?',
      optionA: {
        description: 'Sleepy side street',
        placeholder: '🌙 Quiet neighbors',
      },
      optionB: {
        description: 'Vibrant commercial street',
        placeholder: '☀️ Cafés, shops, people',
      },
    },
    // Traffic
    {
      dimension: 'traffic',
      pairId: 'traffic_1',
      context: 'Transportation',
      question: 'Which location suits you?',
      optionA: {
        description: 'Away from busy roads',
        placeholder: '🚶 Pedestrian priority',
      },
      optionB: {
        description: 'Near main thoroughfare',
        placeholder: '🚗🚕 Traffic access',
      },
    },
    // Historic style
    {
      dimension: 'historic_style',
      pairId: 'historic_1',
      context: 'Architecture preference',
      question: 'Which building style do you prefer?',
      optionA: {
        description: 'Historic/classical design',
        placeholder: '🏛️ Traditional materials, forms',
      },
      optionB: {
        description: 'Contemporary/modern design',
        placeholder: '🏢 New materials, clean lines',
      },
    },
    {
      dimension: 'historic_style',
      pairId: 'historic_2',
      context: 'Neighborhood character',
      question: 'Which appeals to you more?',
      optionA: {
        description: 'Preserved historic district',
        placeholder: '🏰 Heritage & tradition',
      },
      optionB: {
        description: 'New development',
        placeholder: '🏗️ Modern & fresh',
      },
    },
    // Contemporary style
    {
      dimension: 'contemporary_style',
      pairId: 'contemp_1',
      context: 'Design preference',
      question: 'Which excites you more?',
      optionA: {
        description: 'Timeless classic design',
        placeholder: '🏛️ Enduring style',
      },
      optionB: {
        description: 'Cutting-edge contemporary',
        placeholder: '✨ Bold & innovative',
      },
    },
    // Natural materials
    {
      dimension: 'natural_materials',
      pairId: 'materials_1',
      context: 'Building materials',
      question: 'Which materials appeal to you?',
      optionA: {
        description: 'Natural: wood, stone, brick',
        placeholder: '🧱🪵 Organic textures',
      },
      optionB: {
        description: 'Modern: glass, steel, composite',
        placeholder: '🪟🔩 Sleek surfaces',
      },
    },
    // Iconic buildings
    {
      dimension: 'iconic_buildings',
      pairId: 'iconic_1',
      context: 'Architectural statements',
      question: 'How do you feel about standout buildings?',
      optionA: {
        description: 'Prefer harmonious context',
        placeholder: '🏘️ Fit in with surroundings',
      },
      optionB: {
        description: 'Enjoy iconic landmarks',
        placeholder: '🗼 Bold & memorable',
      },
    },
    // Legibility
    {
      dimension: 'legibility',
      pairId: 'legible_1',
      context: 'Urban layout',
      question: 'Which street pattern do you prefer?',
      optionA: {
        description: 'Clear grid, easy navigation',
        placeholder: '╬ Simple & logical',
      },
      optionB: {
        description: 'Organic, winding streets',
        placeholder: '🌀 Discovery & surprise',
      },
    },
    // Exploratory complexity
    {
      dimension: 'exploratory',
      pairId: 'explore_1',
      context: 'Neighborhood layout',
      question: 'Which layout intrigues you?',
      optionA: {
        description: 'Straightforward paths',
        placeholder: '→ Know where you\'re going',
      },
      optionB: {
        description: 'Maze-like exploration',
        placeholder: '↻ Discover hidden spots',
      },
    },
    // Home open plan
    {
      dimension: 'home_open_plan',
      pairId: 'home_plan_1',
      context: 'Living space',
      question: 'Which home layout do you prefer?',
      optionA: {
        description: 'Traditional room divisions',
        placeholder: '🚪🛋️🚪 Separate spaces',
      },
      optionB: {
        description: 'Open-plan living area',
        placeholder: '🛋️🍽️ Unified space',
      },
    },
    // Home privacy
    {
      dimension: 'home_privacy',
      pairId: 'privacy_1',
      context: 'Home design',
      question: 'What matters more to you?',
      optionA: {
        description: 'Open, connected spaces',
        placeholder: '🔓 Togetherness',
      },
      optionB: {
        description: 'Private, separate rooms',
        placeholder: '🔒 Personal space',
      },
    },
    // Workplace open plan
    {
      dimension: 'workplace_open_plan',
      pairId: 'work_plan_1',
      context: 'Office environment',
      question: 'Which workspace do you prefer?',
      optionA: {
        description: 'Private offices/booths',
        placeholder: '🚪💼 Quiet focus',
      },
      optionB: {
        description: 'Open collaborative space',
        placeholder: '💼___💼 Shared energy',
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
          Choose Your City
        </h2>
        <p className="text-gray-600">
          Pair {pairIndex + 1} of {imagePairs.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
          <div
            className="bg-accent h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <div className="text-center mb-2">
          <span className="inline-block bg-amber-100 text-amber-800 text-sm px-3 py-1 rounded-full">
            {currentPair.context}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
          {currentPair.question}
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => handleChoice('A')}
            className="group relative bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 rounded-lg overflow-hidden transition-all hover:border-accent hover:shadow-lg active:scale-98"
          >
            <div className="aspect-[4/3] flex items-center justify-center text-6xl bg-gradient-to-br from-blue-100 to-cyan-100">
              {currentPair.optionA.placeholder}
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 text-center">
                {currentPair.optionA.description}
              </h4>
            </div>
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border-2 border-gray-300 group-hover:border-accent transition-colors shadow-sm"></div>
          </button>

          <button
            onClick={() => handleChoice('B')}
            className="group relative bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 rounded-lg overflow-hidden transition-all hover:border-accent hover:shadow-lg active:scale-98"
          >
            <div className="aspect-[4/3] flex items-center justify-center text-6xl bg-gradient-to-br from-green-100 to-emerald-100">
              {currentPair.optionB.placeholder}
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 text-center">
                {currentPair.optionB.description}
              </h4>
            </div>
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border-2 border-gray-300 group-hover:border-accent transition-colors shadow-sm"></div>
          </button>
        </div>

        <p className="text-sm text-gray-500 text-center mt-6">
          💡 In production, these will be real photos of streets and buildings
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
