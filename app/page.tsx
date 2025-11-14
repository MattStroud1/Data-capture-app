'use client';

import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Module1 from '@/components/Module1';
import Module2 from '@/components/Module2';
import Module3 from '@/components/Module3';
import Module4 from '@/components/Module4';
import Module5 from '@/components/Module5';
import ProgressBar from '@/components/ProgressBar';
import Welcome from '@/components/Welcome';
import Complete from '@/components/Complete';
import { SessionData } from '@/lib/types';

export default function Home() {
  const [currentModule, setCurrentModule] = useState<number>(0);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [startTime] = useState<number>(Date.now());

  useEffect(() => {
    // Initialize session
    const userId = uuidv4();
    const sessionId = `s_${new Date().toISOString().split('T')[0]}_${Math.random().toString(36).substring(7)}`;

    setSessionData({
      userId,
      sessionId,
      currentModule: 0,
      startTime,
      moduleData: {},
    });

    // Detect device type
    const deviceType = /Mobile|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
    localStorage.setItem('deviceType', deviceType);
  }, [startTime]);

  const handleModuleComplete = (moduleNumber: number, data: any) => {
    if (!sessionData) return;

    const updatedData = {
      ...sessionData,
      moduleData: {
        ...sessionData.moduleData,
        [`module${moduleNumber}`]: data,
      },
    };

    setSessionData(updatedData);
    setCurrentModule(moduleNumber + 1);

    // Save progress to localStorage
    localStorage.setItem('sessionData', JSON.stringify(updatedData));
  };

  const handleStart = () => {
    setCurrentModule(1);
  };

  const renderModule = () => {
    if (currentModule === 0) {
      return <Welcome onStart={handleStart} />;
    }

    if (currentModule === 6) {
      return <Complete sessionData={sessionData} />;
    }

    const modules = [
      <Module1 key="m1" onComplete={(data) => handleModuleComplete(1, data)} />,
      <Module2 key="m2" onComplete={(data) => handleModuleComplete(2, data)} />,
      <Module3 key="m3" onComplete={(data) => handleModuleComplete(3, data)} />,
      <Module4 key="m4" onComplete={(data) => handleModuleComplete(4, data)} />,
      <Module5 key="m5" onComplete={(data) => handleModuleComplete(5, data)} sessionData={sessionData} />,
    ];

    return modules[currentModule - 1];
  };

  return (
    <main className="min-h-screen flex flex-col">
      {currentModule > 0 && currentModule < 6 && (
        <ProgressBar currentModule={currentModule} totalModules={5} />
      )}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {renderModule()}
        </div>
      </div>
    </main>
  );
}
