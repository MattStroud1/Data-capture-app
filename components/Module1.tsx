'use client';

import { useState } from 'react';
import { Module1Data } from '@/lib/types';

interface Module1Props {
  onComplete: (data: Module1Data) => void;
}

export default function Module1({ onComplete }: Module1Props) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Module1Data>({});

  const questions = [
    {
      id: 'age_band',
      title: 'What is your age?',
      type: 'select',
      options: ['16-24', '25-34', '35-44', '45-54', '55-64', '65+'],
    },
    {
      id: 'gender_identity',
      title: 'How do you identify?',
      type: 'select',
      options: ['Male', 'Female', 'Non-binary', 'Prefer not to say'],
    },
    {
      id: 'country_of_residence',
      title: 'Where do you currently live?',
      type: 'select',
      options: ['NL (Netherlands)', 'SA (Saudi Arabia)', 'US (United States)', 'GB (United Kingdom)', 'DE (Germany)', 'FR (France)', 'Other'],
    },
    {
      id: 'city_or_region',
      title: 'Which city or region?',
      type: 'text',
      placeholder: 'e.g., Amsterdam, Riyadh, New York',
    },
    {
      id: 'urban_rural_upbringing',
      title: 'Where did you grow up?',
      type: 'select',
      options: ['Rural area', 'Small town', 'Mid-size city', 'Big city'],
    },
    {
      id: 'education_level',
      title: 'What is your highest level of education?',
      type: 'select',
      options: ['Secondary school', 'Vocational training', 'Bachelor degree', 'Master degree', 'Doctorate'],
    },
    {
      id: 'household_income_band',
      title: 'Household income (optional)',
      type: 'select',
      options: ['Prefer not to say', 'Low income', 'Middle income', 'High income'],
      optional: true,
    },
    {
      id: 'employment_status',
      title: 'What is your employment status?',
      type: 'select',
      options: ['Student', 'Employed full-time', 'Employed part-time', 'Self-employed', 'Unemployed', 'Retired'],
    },
    {
      id: 'sector',
      title: 'What sector do you work/study in?',
      type: 'select',
      options: ['Technology', 'Finance', 'Government/Public', 'Construction', 'Healthcare', 'Education', 'Retail', 'Creative/Arts', 'Other'],
    },
    {
      id: 'current_housing_type',
      title: 'What type of housing do you live in?',
      type: 'select',
      options: ['Apartment/Flat', 'Detached house', 'Terraced house', 'Shared accommodation', 'Social housing'],
    },
    {
      id: 'risk_attitude_self_report',
      title: 'How much do you enjoy taking risks in general?',
      type: 'slider',
      min: 1,
      max: 7,
      labels: ['Hate risk', 'Neutral', 'Love risk'],
    },
    {
      id: 'time_preference_self_report',
      title: 'How patient are you with waiting for future rewards?',
      type: 'slider',
      min: 1,
      max: 7,
      labels: ['Prefer now', 'Neutral', 'Happy to wait'],
    },
    {
      id: 'social_value_orientation_self_report',
      title: 'When making decisions, do you focus on yourself or the community?',
      type: 'slider',
      min: 1,
      max: 7,
      labels: ['Mostly myself', 'Balanced', 'Community first'],
    },
    {
      id: 'environmental_concern',
      title: 'How much do you care about environmental issues?',
      type: 'slider',
      min: 1,
      max: 7,
      labels: ['Not at all', 'Somewhat', 'Very much'],
    },
    {
      id: 'tolerance_for_ambiguity',
      title: 'How do you feel about uncertainty and open-ended situations?',
      type: 'slider',
      min: 1,
      max: 7,
      labels: ['Dislike uncertainty', 'Neutral', 'Enjoy ambiguity'],
    },
  ];

  const currentQuestion = questions[step];

  const handleAnswer = (value: string | number) => {
    const updatedData = {
      ...formData,
      [currentQuestion.id]: value,
    };
    setFormData(updatedData);

    // Auto-advance after selection (except for text input)
    if (currentQuestion.type !== 'text') {
      setTimeout(() => {
        if (step < questions.length - 1) {
          setStep(step + 1);
        } else {
          onComplete(updatedData);
        }
      }, 300);
    }
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const progress = ((step + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Quick Profile
        </h2>
        <p className="text-gray-600">
          Question {step + 1} of {questions.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
          <div
            className="bg-primary h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          {currentQuestion.title}
          {currentQuestion.optional && (
            <span className="text-sm text-gray-500 ml-2">(optional)</span>
          )}
        </h3>

        {currentQuestion.type === 'select' && (
          <div className="grid gap-3">
            {currentQuestion.options?.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`p-4 text-left border-2 rounded-lg transition-all hover:border-primary hover:bg-blue-50 ${
                  formData[currentQuestion.id as keyof Module1Data] === option
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === 'text' && (
          <div>
            <input
              type="text"
              value={(formData[currentQuestion.id as keyof Module1Data] as string) || ''}
              onChange={(e) =>
                setFormData({ ...formData, [currentQuestion.id]: e.target.value })
              }
              placeholder={currentQuestion.placeholder}
              className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            />
            <button
              onClick={handleNext}
              disabled={!formData[currentQuestion.id as keyof Module1Data]}
              className="mt-4 w-full bg-primary hover:bg-indigo-700 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {currentQuestion.type === 'slider' && (
          <div>
            <input
              type="range"
              min={currentQuestion.min}
              max={currentQuestion.max}
              value={(formData[currentQuestion.id as keyof Module1Data] as number) || 4}
              onChange={(e) => handleAnswer(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #4F46E5 0%, #4F46E5 ${
                  ((((formData[currentQuestion.id as keyof Module1Data] as number) || 4) - (currentQuestion.min || 1)) /
                    ((currentQuestion.max || 7) - (currentQuestion.min || 1))) *
                  100
                }%, #E5E7EB ${
                  ((((formData[currentQuestion.id as keyof Module1Data] as number) || 4) - (currentQuestion.min || 1)) /
                    ((currentQuestion.max || 7) - (currentQuestion.min || 1))) *
                  100
                }%, #E5E7EB 100%)`,
              }}
            />
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              {currentQuestion.labels?.map((label, idx) => (
                <span key={idx} className={idx === 1 ? 'text-center' : idx === 2 ? 'text-right' : ''}>
                  {label}
                </span>
              ))}
            </div>
            <div className="text-center mt-4">
              <span className="inline-block bg-primary text-white px-4 py-2 rounded-full font-semibold">
                {formData[currentQuestion.id as keyof Module1Data] || 4}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={handleBack}
          disabled={step === 0}
          className="px-6 py-2 text-gray-600 hover:text-gray-900 disabled:text-gray-300 font-medium transition-colors"
        >
          ← Back
        </button>
        <span className="text-sm text-gray-500">
          {step + 1} / {questions.length}
        </span>
      </div>
    </div>
  );
}
