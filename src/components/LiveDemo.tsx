import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, TrendingUp, Clock, Zap } from 'lucide-react';

interface TestItem {
  id: number;
  name: string;
  duration: number;
  priority: 'high' | 'medium' | 'low';
  status: 'waiting' | 'running' | 'completed';
  aiScore: number;
}

export default function LiveDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [tests, setTests] = useState<TestItem[]>([
    { id: 1, name: 'Critical Path Tests', duration: 150, priority: 'high', status: 'waiting', aiScore: 95 },
    { id: 2, name: 'Integration Suite', duration: 255, priority: 'high', status: 'waiting', aiScore: 88 },
    { id: 3, name: 'API Endpoint Tests', duration: 180, priority: 'medium', status: 'waiting', aiScore: 72 },
    { id: 4, name: 'UI Regression', duration: 405, priority: 'medium', status: 'waiting', aiScore: 65 },
    { id: 5, name: 'Unit Tests', duration: 80, priority: 'low', status: 'waiting', aiScore: 45 },
    { id: 6, name: 'Performance Tests', duration: 320, priority: 'low', status: 'waiting', aiScore: 38 },
  ]);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalSaved, setTotalSaved] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => prev + 1);

      setTests((prevTests) => {
        const updatedTests = [...prevTests];
        const runningTest = updatedTests.find((t) => t.status === 'running');

        if (runningTest) {
          runningTest.duration -= 1;
          if (runningTest.duration <= 0) {
            runningTest.status = 'completed';
            setTotalSaved((prev) => prev + Math.floor(Math.random() * 30) + 10);
          }
        } else {
          const nextTest = updatedTests.find((t) => t.status === 'waiting');
          if (nextTest) {
            nextTest.status = 'running';
          } else {
            setIsRunning(false);
          }
        }

        return updatedTests;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setCurrentTime(0);
    setTotalSaved(0);
    setTests([
      { id: 1, name: 'Critical Path Tests', duration: 150, priority: 'high', status: 'waiting', aiScore: 95 },
      { id: 2, name: 'Integration Suite', duration: 255, priority: 'high', status: 'waiting', aiScore: 88 },
      { id: 3, name: 'API Endpoint Tests', duration: 180, priority: 'medium', status: 'waiting', aiScore: 72 },
      { id: 4, name: 'UI Regression', duration: 405, priority: 'medium', status: 'waiting', aiScore: 65 },
      { id: 5, name: 'Unit Tests', duration: 80, priority: 'low', status: 'waiting', aiScore: 45 },
      { id: 6, name: 'Performance Tests', duration: 320, priority: 'low', status: 'waiting', aiScore: 38 },
    ]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section ref={sectionRef} id="demo" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5">
        <img
          src="/demobg.png"
          alt="Demo background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 scroll-reveal">
          <div className="inline-flex items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-4 px-6 rounded-3xl shadow-3d bg-white/50 backdrop-blur-sm">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            Live Build <span className="gradient-text">Prioritization</span> Demo
            </h2>
            <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src="/demobg.png"
                alt="Live Demo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Watch AI dynamically rank and process builds in real-time
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-3d p-8 border border-gray-100 scroll-reveal">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="px-6 py-3 bg-[#CF0F47] text-white font-semibold rounded-lg hover:bg-[#FF0B55] transition-all shadow-lg flex items-center space-x-2"
                aria-label={isRunning ? 'Pause simulation' : 'Start simulation'}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Start</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all flex items-center space-x-2"
                aria-label="Reset simulation"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <Clock className="w-5 h-5 text-[#CF0F47]" />
                <div>
                  <div className="text-xs text-gray-500">Elapsed</div>
                  <div className="font-mono font-bold">{formatTime(Math.floor(currentTime / 20))}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <div>
                  <div className="text-xs text-gray-500">Time Saved</div>
                  <div className="font-mono font-bold text-green-600">{totalSaved}s</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <Zap className="w-5 h-5 text-[#CF0F47]" />
                <div>
                  <div className="text-xs text-gray-500">Completed</div>
                  <div className="font-bold">{tests.filter((t) => t.status === 'completed').length}/{tests.length}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {tests.map((test, index) => (
              <div
                key={test.id}
                className={`relative bg-white rounded-lg p-6 border transition-all ${
                  test.status === 'running'
                    ? 'border-[#CF0F47] shadow-lg scale-105'
                    : test.status === 'completed'
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200'
                }`}
                style={{
                  transform: test.status === 'running' ? 'scale(1.02)' : 'scale(1)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                      <h4 className="text-lg font-semibold">{test.name}</h4>
                      {test.status === 'running' && (
                        <span className="flex items-center text-[#CF0F47] text-sm font-semibold">
                          <span className="w-2 h-2 bg-[#CF0F47] rounded-full mr-2 animate-pulse" />
                          Running
                        </span>
                      )}
                      {test.status === 'completed' && (
                        <span className="flex items-center text-green-600 text-sm font-semibold">
                          <span className="w-2 h-2 bg-green-600 rounded-full mr-2" />
                          Completed
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-6 text-sm">
                      <div>
                        <span className="text-gray-500">Priority: </span>
                        <span
                          className={`font-semibold ${
                            test.priority === 'high'
                              ? 'text-[#CF0F47]'
                              : test.priority === 'medium'
                              ? 'text-orange-500'
                              : 'text-gray-600'
                          }`}
                        >
                          {test.priority.charAt(0).toUpperCase() + test.priority.slice(1)}
                        </span>
                      </div>

                      <div>
                        <span className="text-gray-500">AI Score: </span>
                        <span className="font-semibold text-[#CF0F47]">{test.aiScore}/100</span>
                      </div>

                      <div>
                        <span className="text-gray-500">Time: </span>
                        <span className="font-mono font-semibold">
                          {test.status === 'completed' ? 'Done' : `${Math.ceil(test.duration / 20)}s`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {test.status === 'running' && (
                  <div className="mt-4">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#CF0F47] to-[#FF0B55] transition-all duration-300"
                        style={{ width: `${((150 - test.duration) / 150) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-[#FFDED4] rounded-lg scroll-reveal">
            <div className="flex items-start space-x-3">
              <Zap className="w-6 h-6 text-[#CF0F47] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-[#CF0F47] mb-1">AI Prioritization in Action</h4>
                <p className="text-sm text-gray-700">
                Builds are intelligently reordered based on code complexity, integration dependencies, and past performance data. High-impact builds run first, cutting release cycles by up to 40%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
