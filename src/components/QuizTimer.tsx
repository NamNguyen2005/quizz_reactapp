import React, { useState, useEffect } from 'react';
import { Card, Progress, Typography, Badge } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

interface QuizTimerProps {
  duration: number; // duration in minutes
  onTimeUp: () => void;
  isActive: boolean;
}

export const QuizTimer: React.FC<QuizTimerProps> = ({ duration, onTimeUp, isActive }) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // convert to seconds
  const totalSeconds = duration * 60;

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, timeLeft, onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercent = () => {
    return ((totalSeconds - timeLeft) / totalSeconds) * 100;
  };

  const getStatusColor = () => {
    const percentLeft = (timeLeft / totalSeconds) * 100;
    if (percentLeft > 50) return 'success';
    if (percentLeft > 20) return 'normal';
    return 'exception';
  };

  const isWarning = timeLeft <= 300; // 5 minutes warning

  return (
    <Card className="mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ClockCircleOutlined className={`text-xl ${isWarning ? 'text-red-500 animate-pulse' : 'text-blue-500'}`} />
          <div>
            <Text type="secondary" className="text-sm">Time Remaining</Text>
            <Title level={4} className={`m-0 ${isWarning ? 'text-red-500' : ''}`}>
              {formatTime(timeLeft)}
            </Title>
          </div>
        </div>
        
        <div className="text-right">
          <Badge 
            count={isWarning ? 'Warning' : 'Active'} 
            color={isWarning ? 'red' : 'green'} 
            className="mb-2"
          />
          <Progress
            type="circle"
            percent={getProgressPercent()}
            size={80}
            status={getStatusColor()}
            format={() => `${Math.floor((timeLeft / totalSeconds) * 100)}%`}
          />
        </div>
      </div>
    </Card>
  );
};