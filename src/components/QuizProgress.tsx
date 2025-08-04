import React from 'react';
import { Progress, Card, Space, Typography, Button } from 'antd';
import { CheckCircleOutlined, MinusCircleOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

interface QuizProgressProps {
  totalQuestions: number;
  answeredQuestions: number;
  currentQuestion: number;
  onQuestionJump: (questionIndex: number) => void;
  answers: { [key: string]: string | number };
}

export const QuizProgress: React.FC<QuizProgressProps> = ({
  totalQuestions,
  answeredQuestions,
  currentQuestion,
  onQuestionJump,
  answers
}) => {
  const progressPercent = (answeredQuestions / totalQuestions) * 100;

  return (
    <Card className="mb-4">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <Title level={5} className="m-0">Quiz Progress</Title>
          <Text type="secondary">
            {answeredQuestions}/{totalQuestions} answered
          </Text>
        </div>
        <Progress 
          percent={progressPercent} 
          status="active"
          strokeColor={{
            from: '#108ee9',
            to: '#87d068',
          }}
        />
      </div>

      <div className="mb-4">
        <Text strong className="text-sm">Quick Navigation:</Text>
        <div className="grid grid-cols-8 gap-2 mt-2">
          {Array.from({ length: totalQuestions }, (_, index) => {
            const questionNumber = index + 1;
            const questionId = questionNumber.toString();
            const isAnswered = answers[questionId] !== undefined;
            const isCurrent = index === currentQuestion;
            
            return (
              <Button
                key={index}
                size="small"
                type={isCurrent ? 'primary' : isAnswered ? 'default' : 'dashed'}
                onClick={() => onQuestionJump(index)}
                className={`h-8 text-xs ${
                  isAnswered ? 'border-green-400 text-green-600' : ''
                }`}
                icon={isAnswered ? <CheckCircleOutlined /> : <MinusCircleOutlined />}
              >
                {questionNumber}
              </Button>
            );
          })}
        </div>
      </div>

      <Space className="w-full justify-between">
        <div>
          <Text type="secondary" className="text-sm">Current Question:</Text>
          <Title level={4} className="m-0 text-blue-600">
            {currentQuestion + 1} / {totalQuestions}
          </Title>
        </div>
        <div className="text-right">
          <Text type="secondary" className="text-sm">Completion:</Text>
          <Title level={4} className="m-0 text-green-600">
            {Math.round(progressPercent)}%
          </Title>
        </div>
      </Space>
    </Card>
  );
};