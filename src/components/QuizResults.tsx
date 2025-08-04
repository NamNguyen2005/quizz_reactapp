import React from 'react';
import { Card, Typography, Progress, Space, Divider, Tag, Button } from 'antd';
import { TrophyOutlined, CheckCircleOutlined, CloseCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { Question, QuizResult } from '../types/quiz';

const { Title, Text, Paragraph } = Typography;

interface QuizResultsProps {
  questions: Question[];
  results: QuizResult[];
  onRestart: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({ questions, results, onRestart }) => {
  const totalQuestions = questions.length;
  const multipleChoiceQuestions = questions.filter(q => q.type === 'multiple-choice');
  const correctAnswers = results.filter(result => result.isCorrect).length;
  const scorePercentage = totalQuestions > 0 ? Math.round((correctAnswers / multipleChoiceQuestions.length) * 100) : 0;

  const getScoreColor = () => {
    if (scorePercentage >= 80) return 'success';
    if (scorePercentage >= 60) return 'normal';
    return 'exception';
  };

  const getGrade = () => {
    if (scorePercentage >= 90) return { grade: 'A+', color: 'gold' };
    if (scorePercentage >= 85) return { grade: 'A', color: 'gold' };
    if (scorePercentage >= 80) return { grade: 'B+', color: 'lime' };
    if (scorePercentage >= 75) return { grade: 'B', color: 'green' };
    if (scorePercentage >= 70) return { grade: 'C+', color: 'blue' };
    if (scorePercentage >= 60) return { grade: 'C', color: 'orange' };
    if (scorePercentage >= 50) return { grade: 'D', color: 'red' };
    return { grade: 'F', color: 'red' };
  };

  const gradeInfo = getGrade();

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/*Tom tat*/}
      <Card className="mb-6 text-center">
        <TrophyOutlined className="text-6xl text-yellow-500 mb-4" />
        <Title level={2} className="mb-4">Quiz Completed!</Title>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <Title level={3} className={`m-0 text-${gradeInfo.color}-500`}>
              {gradeInfo.grade}
            </Title>
            <Text type="secondary">Grade</Text>
          </div>
          <div className="text-center">
            <Title level={3} className="m-0 text-blue-600">
              {correctAnswers}/{multipleChoiceQuestions.length}
            </Title>
            <Text type="secondary">Correct Answers</Text>
          </div>
          <div className="text-center">
            <Title level={3} className="m-0 text-green-600">
              {scorePercentage}%
            </Title>
            <Text type="secondary">Score</Text>
          </div>
        </div>

        <Progress
          percent={scorePercentage}
          status={getScoreColor()}
          strokeWidth={12}
          className="mb-4"
        />

        <Space>
          <Button 
            type="primary" 
            icon={<ReloadOutlined />} 
            onClick={onRestart}
            size="large"
          >
            Retake Quiz
          </Button>
        </Space>
      </Card>

      {/* ket qua chi tiet */}
      <Card title="Detailed Results" className="mb-6">
        <div className="space-y-4">
          {questions.map((question, index) => {
            const result = results.find(r => r.questionId === question.id);
            const isCorrect = result?.isCorrect;
            
            return (
              <div key={question.id} className="border-b pb-4 last:border-b-0">
                <div className="flex items-start justify-between mb-2">
                  <Text strong className="text-base">
                    {index + 1}. {question.question}
                  </Text>
                  <Space>
                    <Tag color={question.difficulty === 'easy' ? 'green' : question.difficulty === 'medium' ? 'orange' : 'red'}>
                      {question.difficulty.toUpperCase()}
                    </Tag>
                    {question.type === 'multiple-choice' && (
                      isCorrect ? 
                        <CheckCircleOutlined className="text-green-500 text-lg" /> : 
                        <CloseCircleOutlined className="text-red-500 text-lg" />
                    )}
                  </Space>
                </div>
                
                {question.type === 'multiple-choice' ? (
                  <div className="ml-4">
                    <Text type="secondary">Your answer: </Text>
                    <Text className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                      {question.options?.[result?.userAnswer as number] || 'Not answered'}
                    </Text>
                    {!isCorrect && (
                      <>
                        <br />
                        <Text type="secondary">Correct answer: </Text>
                        <Text className="text-green-600">
                          {question.options?.[question.correctAnswer as number]}
                        </Text>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="ml-4">
                    <div className="mb-2">
                      <Text type="secondary">Your answer:</Text>
                      <Paragraph className="ml-2 p-3 bg-gray-50 border rounded mt-1">
                        {result?.userAnswer || 'Not answered'}
                      </Paragraph>
                    </div>
                    <div>
                      <Text type="secondary">Sample answer:</Text>
                      <Paragraph className="ml-2 p-3 bg-blue-50 border-l-4 border-blue-400 rounded mt-1">
                        {question.correctAnswer}
                      </Paragraph>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Thống kê */}
      <Card title="Performance Breakdown">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Title level={5}>By Difficulty Level</Title>
            {['easy', 'medium', 'hard'].map(difficulty => {
              const difficultyQuestions = questions.filter(q => q.difficulty === difficulty && q.type === 'multiple-choice');
              const correctInDifficulty = results.filter(r => {
                const question = questions.find(q => q.id === r.questionId);
                return question?.difficulty === difficulty && r.isCorrect;
              }).length;
              const percentage = difficultyQuestions.length > 0 ? Math.round((correctInDifficulty / difficultyQuestions.length) * 100) : 0;
              
              return (
                <div key={difficulty} className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <Text className="capitalize">{difficulty}:</Text>
                    <Text>{correctInDifficulty}/{difficultyQuestions.length} ({percentage}%)</Text>
                  </div>
                  <Progress 
                    percent={percentage} 
                    size="small" 
                    strokeColor={difficulty === 'easy' ? '#52c41a' : difficulty === 'medium' ? '#faad14' : '#f5222d'}
                  />
                </div>
              );
            })}
          </div>
          
          <div>
            <Title level={5}>Question Types</Title>
            {['multiple-choice', 'essay'].map(type => {
              const typeQuestions = questions.filter(q => q.type === type);
              const answeredInType = results.filter(r => {
                const question = questions.find(q => q.id === r.questionId);
                return question?.type === type && r.userAnswer;
              }).length;
              const percentage = typeQuestions.length > 0 ? Math.round((answeredInType / typeQuestions.length) * 100) : 0;
              
              return (
                <div key={type} className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <Text className="capitalize">{type.replace('-', ' ')}:</Text>
                    <Text>{answeredInType}/{typeQuestions.length} answered ({percentage}%)</Text>
                  </div>
                  <Progress 
                    percent={percentage} 
                    size="small" 
                    strokeColor={type === 'multiple-choice' ? '#1890ff' : '#722ed1'}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
};