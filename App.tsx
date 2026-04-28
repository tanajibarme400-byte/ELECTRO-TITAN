import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ReportIssue } from './pages/ReportIssue';
import { PriorityResult } from './pages/PriorityResult';
import { Dashboard } from './pages/Dashboard';
import { Volunteer } from './pages/Volunteer';
import { TaskStatus } from './pages/TaskStatus';
import { SuccessScreen } from './pages/SuccessScreen';
import { AppProvider } from './context/AppContext';

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="report" element={<ReportIssue />} />
                        <Route path="priority-result" element={<PriorityResult />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="volunteer" element={<Volunteer />} />
                        <Route path="status" element={<TaskStatus />} />
                        <Route path="success" element={<SuccessScreen />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AppProvider>
    );
}

export default App;
