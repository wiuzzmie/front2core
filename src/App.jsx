// ROOT COMPONENT
// ---------------------------------------------------------------
// Sets up three things every page needs:
//   1. <BrowserRouter>    → shows the right page for the current URL
//   2. <LanguageProvider> → shares the chosen language (English / BM)
//   3. <ProgressProvider> → shares the learner's progress with every page
//
// URL map:
//   /                    Dashboard
//   /roadmap             12-week roadmap
//   /weeks/:weekId       One week   (e.g. /weeks/week-01)
//   /lessons/:lessonId   One lesson (e.g. /lessons/what-is-a-software-system)
//   /progress            Progress summary
//   anything else        404 page

import { BrowserRouter, Route, Routes } from 'react-router';
import { LanguageProvider } from './i18n/LanguageProvider.jsx';
import { ProgressProvider } from './progress/ProgressProvider.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import RoadmapPage from './pages/RoadmapPage.jsx';
import WeekPage from './pages/WeekPage.jsx';
import LessonPage from './pages/LessonPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ProgressProvider>
          <Routes>
            {/* Every route inside this one is shown within AppLayout (top nav + footer). */}
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="roadmap" element={<RoadmapPage />} />
              <Route path="weeks/:weekId" element={<WeekPage />} />
              <Route path="lessons/:lessonId" element={<LessonPage />} />
              <Route path="progress" element={<ProgressPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </ProgressProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
