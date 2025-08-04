import React from 'react';
import { Card, Radio, Input, Typography, Tag, Space } from 'antd';
import { Question } from '../types/quiz';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  onAnswerChange: (questionId: string, answer: string | number) => void;
  showResult?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  onAnswerChange,
  showResult = false
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'green';
      case 'medium': return 'orange';
      case 'hard': return 'red';
      default: return 'blue';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'multiple-choice': return 'blue';
      case 'essay': return 'purple';
      default: return 'default';
    }
  };

  const handleRadioChange = (e: any) => {
    onAnswerChange(question.id, e.target.value);
  };

  const handleTextAreaChange = (e: any) => {
    onAnswerChange(question.id, e.target.value);
  };

  const isCorrect = showResult && question.userAnswer === question.correctAnswer;

  return (
    <Card 
      className={`mb-6 transition-all duration-300 hover:shadow-lg ${
        showResult ? (isCorrect ? 'border-green-400' : 'border-red-400') : 'border-blue-200'
      }`}
      title={
        <div className="flex items-center justify-between">
          <Title level={4} className="m-0">
            Question {questionNumber}
          </Title>
          <Space>
            <Tag color={getDifficultyColor(question.difficulty)}>
              {question.difficulty.toUpperCase()}
            </Tag>
            <Tag color={getTypeColor(question.type)}>
              {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Essay'}
            </Tag>
          </Space>
        </div>
      }
    >
      <Paragraph className="text-base mb-4 leading-relaxed">
        {question.question}
      </Paragraph>

      {question.type === 'multiple-choice' && question.options ? (
        <Radio.Group 
          onChange={handleRadioChange} 
          value={question.userAnswer}
          className="w-full"
        >
          <Space direction="vertical" className="w-full">
            {question.options.map((option, index) => (
              <Radio 
                key={index} 
                value={index}
                className={`p-3 border rounded-lg transition-colors hover:bg-blue-50 ${
                  showResult && index === question.correctAnswer 
                    ? 'border-green-400 bg-green-50' 
                    : showResult && index === question.userAnswer && index !== question.correctAnswer
                    ? 'border-red-400 bg-red-50'
                    : 'border-gray-200'
                }`}
              >
                <Text className="ml-2">{option}</Text>
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      ) : (
        <div>
          <Text className="text-sm text-gray-500 mb-2 block">
            Provide your detailed answer below:
          </Text>
          <TextArea
            rows={4}
            placeholder="Type your answer here..."
            onChange={handleTextAreaChange}
            value={question.userAnswer as string}
            className="resize-none"
          />
          {showResult && (
            <div className="mt-3 p-3 bg-blue-50 border-l-4 border-blue-400 rounded">
              <Text strong>Sample Answer:</Text>
              <Paragraph className="mt-1 mb-0">{question.correctAnswer}</Paragraph>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};