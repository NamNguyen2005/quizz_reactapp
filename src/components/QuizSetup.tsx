import React from "react";
import {
  Card,
  Button,
  Typography,
  Space,
  Tag,
  Statistic,
  Row,
  Col,
} from "antd";
import {
  PlayCircleOutlined,
  BookOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { Question } from "../types/quiz";

const { Title, Paragraph } = Typography;

interface QuizSetupProps {
  questions: Question[];
  onStartQuiz: () => void;
}

export const QuizSetup: React.FC<QuizSetupProps> = ({
  questions,
  onStartQuiz,
}) => {
  const multipleChoiceCount = questions.filter(
    (q) => q.type === "multiple-choice"
  ).length;
  const essayCount = questions.filter((q) => q.type === "essay").length;
  const difficultyCount = {
    easy: questions.filter((q) => q.difficulty === "easy").length,
    medium: questions.filter((q) => q.difficulty === "medium").length,
    hard: questions.filter((q) => q.difficulty === "hard").length,
  };

  return (
    <div className="max-w-4xl mx-auto p-4 min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-2xl text-center shadow-lg">
        <div className="mb-6">
          <BookOutlined className="text-6xl text-blue-500 mb-4" />
          <Title level={2} className="mb-4">
            Programming Knowledge Quiz
          </Title>
          <Paragraph className="text-lg text-gray-600">
            Final exam, major in Information Technology
          </Paragraph>
        </div>

        {/* Thống kê bài kiểm tra */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col span={8}>
            <Statistic
              title="Total Questions"
              value={questions.length}
              prefix={<BookOutlined />}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title="Duration"
              value="60"
              suffix="minutes"
              prefix={<ClockCircleOutlined />}
            />
          </Col>
          <Col span={8}>
            <Statistic title="Pass Score" value="70" suffix="%" prefix="🎯" />
          </Col>
        </Row>

        {/*Phan loai cau hoi */}
        <Card className="mb-6">
          <Title level={4} className="mb-4">
            Question Breakdown
          </Title>

          <div className="mb-4">
            <Paragraph className="mb-2">
              <strong>By Type:</strong>
            </Paragraph>
            <Space wrap>
              <Tag color="blue" className="px-3 py-1">
                Multiple Choice: {multipleChoiceCount}
              </Tag>
              <Tag color="purple" className="px-3 py-1">
                Essay: {essayCount}
              </Tag>
            </Space>
          </div>

          <div>
            <Paragraph className="mb-2">
              <strong>By Difficulty:</strong>
            </Paragraph>
            <Space wrap>
              <Tag color="green" className="px-3 py-1">
                Easy: {difficultyCount.easy}
              </Tag>
              <Tag color="orange" className="px-3 py-1">
                Medium: {difficultyCount.medium}
              </Tag>
              <Tag color="red" className="px-3 py-1">
                Hard: {difficultyCount.hard}
              </Tag>
            </Space>
          </div>
        </Card>

        {/* Huong dan */}
        <Card className="mb-6 text-left">
          <Title level={4}>Instructions:</Title>
          <ul className="space-y-2">
            <li>
              • You have <strong>60 minutes</strong> to complete all questions
            </li>
            <li>• You can navigate between questions freely</li>
            <li>• Multiple choice questions are auto-graded</li>
            <li>• Essay questions will show sample answers after submission</li>
            <li>• Your progress is saved as you answer</li>
            <li>• Submit before time runs out to save your answers</li>
          </ul>
        </Card>

        <Button
          type="primary"
          size="large"
          icon={<PlayCircleOutlined />}
          onClick={onStartQuiz}
          className="w-48 h-12 text-lg"
        >
          Start Quiz
        </Button>
      </Card>
    </div>
  );
};
