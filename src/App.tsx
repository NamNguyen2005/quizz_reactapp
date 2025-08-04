import React, { useState } from 'react';
import { ConfigProvider, Layout, Typography } from 'antd';
import { QuizSetup } from './components/QuizSetup';
import { QuizInterface } from './components/QuizInterface';
import { QuizResults } from './components/QuizResults';
import { sampleQuestions } from './data/sampleQuestions';
import { QuizResult, Question } from './types/quiz';

const { Header, Content } = Layout;
const { Title } = Typography;

type QuizState = 'setup' | 'taking' | 'completed';

function App() {
  const [quizState, setQuizState] = useState<QuizState>('setup');
  const [questions] = useState<Question[]>(sampleQuestions);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);

  const handleStartQuiz = () => {
    setQuizState('taking');
  };

  const handleSubmitQuiz = (results: QuizResult[]) => {
    setQuizResults(results);
    setQuizState('completed');
  };

  const handleTimeUp = () => {
    // Time up logic is handled in QuizInterface
  };

  const handleRestartQuiz = () => {
    setQuizResults([]);
    setQuizState('setup');
  };

  const renderContent = () => {
    switch (quizState) {
      case 'setup':
        return (
          <QuizSetup
            questions={questions}
            onStartQuiz={handleStartQuiz}
          />
        );
      case 'taking':
        return (
          <QuizInterface
            questions={questions}
            duration={60} // 60 minutes
            onSubmit={handleSubmitQuiz}
            onTimeUp={handleTimeUp}
          />
        );
      case 'completed':
        return (
          <QuizResults
            questions={questions}
            results={quizResults}
            onRestart={handleRestartQuiz}
          />
        );
      default:
        return null;
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 8,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
      }}
    >
      <Layout className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {quizState === 'taking' && (
          <Header className="bg-white shadow-md">
            <div className="max-w-4xl mx-auto">
              <Title level={3} className="m-0 text-blue-700">
                Programming Knowledge Quiz
              </Title>
            </div>
          </Header>
        )}
        
        <Content className="flex-1">
          {renderContent()}
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;