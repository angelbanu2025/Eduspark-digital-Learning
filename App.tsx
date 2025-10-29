
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LessonView from './components/LessonView';
import ProgressView from './components/ProgressView';
import { LessonProvider } from './contexts/LessonContext';

function App() {
  return (
    <LessonProvider>
      <div className="min-h-screen flex flex-col font-sans text-gray-800">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lesson/:subjectId/:lessonId" element={<LessonView />} />
            <Route path="/progress" element={<ProgressView />} />
          </Routes>
        </main>
        <footer className="bg-white shadow-inner py-4 mt-8">
            <div className="container mx-auto text-center text-gray-500 text-sm">
                © 2024 EduSpark. Empowering Rural Minds.
            </div>
        </footer>
      </div>
    </LessonProvider>
  );
}

export default App;
