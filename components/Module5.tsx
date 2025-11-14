'use client';

import { useState } from 'react';
import { Module5Data, SessionData } from '@/lib/types';

interface Module5Props {
  onComplete: (data: Module5Data) => void;
  sessionData: SessionData | null;
}

export default function Module5({ onComplete, sessionData }: Module5Props) {
  const [formData, setFormData] = useState<Module5Data>({
    choice_confidence: 4,
    difficult_images: [],
    consent_aggregate: false,
    consent_befm: false,
    consent_recontact: false,
  });

  const difficultImageOptions = [
    'Too abstract to judge',
    'Images were unrealistic',
    'Choices were too similar',
    'Not enough context provided',
    'Felt rushed',
    'None - all were clear',
  ];

  const handleSubmit = async () => {
    // Save all data to database via API
    try {
      const response = await fetch('/api/save-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...sessionData,
          moduleData: {
            ...sessionData?.moduleData,
            module5: formData,
          },
          completionTime: Math.round((Date.now() - (sessionData?.startTime || 0)) / 1000),
        }),
      });

      if (response.ok) {
        console.log('Profile saved successfully');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    }

    onComplete(formData);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Quick Reflection
        </h2>
        <p className="text-gray-600">
          Last step - help us improve!
        </p>
      </div>

      <div className="space-y-8">
        {/* Confidence slider */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            How typical were your choices of your real preferences?
          </label>
          <input
            type="range"
            min={1}
            max={7}
            value={formData.choice_confidence}
            onChange={(e) =>
              setFormData({ ...formData, choice_confidence: parseInt(e.target.value) })
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #4F46E5 0%, #4F46E5 ${
                (((formData.choice_confidence ?? 4) - 1) / 6) * 100
              }%, #E5E7EB ${(((formData.choice_confidence ?? 4) - 1) / 6) * 100}%, #E5E7EB 100%)`,
            }}
          />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Not typical</span>
            <span>Somewhat typical</span>
            <span>Very typical</span>
          </div>
          <div className="text-center mt-4">
            <span className="inline-block bg-primary text-white px-4 py-2 rounded-full font-semibold">
              {formData.choice_confidence}
            </span>
          </div>
        </div>

        {/* Difficult images */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Were any images hard to judge or unrealistic?
          </label>
          <div className="grid gap-3">
            {difficultImageOptions.map((option) => (
              <label
                key={option}
                className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary hover:bg-blue-50 transition-all"
              >
                <input
                  type="checkbox"
                  checked={formData.difficult_images?.includes(option)}
                  onChange={(e) => {
                    const updated = e.target.checked
                      ? [...(formData.difficult_images || []), option]
                      : formData.difficult_images?.filter((i) => i !== option) || [];
                    setFormData({ ...formData, difficult_images: updated });
                  }}
                  className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="ml-3 text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Consent */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Data Usage Consent
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Your responses are anonymous and secure. Please indicate how we may use your data:
          </p>

          <div className="space-y-3">
            <label className="flex items-start p-4 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-all">
              <input
                type="checkbox"
                checked={formData.consent_aggregate}
                onChange={(e) =>
                  setFormData({ ...formData, consent_aggregate: e.target.checked })
                }
                className="w-5 h-5 mt-0.5 text-primary border-gray-300 rounded focus:ring-primary flex-shrink-0"
              />
              <div className="ml-3">
                <div className="font-semibold text-gray-900">
                  Aggregate analysis for city planning
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Use my responses in aggregate to improve urban spaces and design
                </div>
              </div>
            </label>

            <label className="flex items-start p-4 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-all">
              <input
                type="checkbox"
                checked={formData.consent_befm}
                onChange={(e) =>
                  setFormData({ ...formData, consent_befm: e.target.checked })
                }
                className="w-5 h-5 mt-0.5 text-primary border-gray-300 rounded focus:ring-primary flex-shrink-0"
              />
              <div className="ml-3">
                <div className="font-semibold text-gray-900">
                  Behavioral modeling (Be.FM)
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Link my behavioral profile to AI models that predict preferences
                </div>
              </div>
            </label>

            <label className="flex items-start p-4 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-all">
              <input
                type="checkbox"
                checked={formData.consent_recontact}
                onChange={(e) =>
                  setFormData({ ...formData, consent_recontact: e.target.checked })
                }
                className="w-5 h-5 mt-0.5 text-primary border-gray-300 rounded focus:ring-primary flex-shrink-0"
              />
              <div className="ml-3">
                <div className="font-semibold text-gray-900">
                  Future research (optional)
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  I'm open to being contacted for follow-up studies
                </div>
              </div>
            </label>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            You can withdraw consent at any time by contacting us with your session ID
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!formData.consent_aggregate && !formData.consent_befm}
          className="w-full bg-primary hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
        >
          {formData.consent_aggregate || formData.consent_befm
            ? 'Complete Survey 🎉'
            : 'Please select at least one consent option'}
        </button>

        {(formData.consent_aggregate || formData.consent_befm) && (
          <p className="text-sm text-gray-600 text-center">
            Thank you for contributing to better urban design!
          </p>
        )}
      </div>
    </div>
  );
}
