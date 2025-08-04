import React, { useState, useCallback } from "react";
import { Button, Card, Space, Typography, Modal, notification } from "antd";
import {
  LeftOutlined,
  RightOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { Question, QuizResult } from "../types/quiz";
import { QuestionCard } from "./QuestionCard";
import { QuizProgress } from "./QuizProgress";
import { QuizTimer } from "./QuizTimer";

const { Title } = Typography;

interface QuizInterfaceProps {
  questions: Question[];
  duration: number;
  onSubmit: (results: QuizResult[]) => void;
  onTimeUp: () => void;
}

export const QuizInterface: React.FC<QuizInterfaceProps> = ({
  questions,
  duration,
  onSubmit,
  onTimeUp,
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string | number }>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswerChange = useCallback(
    (questionId: string, answer: string | number) => {
      setAnswers((prev) => ({
        ...prev,
        [questionId]: answer,
      }));
    },
    []
  );

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleQuestionJump = (questionIndex: number) => {
    setCurrentQuestion(questionIndex);
  };

  const getAnsweredCount = () => {
    return Object.keys(answers).length;
  };

  const handleSubmitQuiz = () => {
    const unansweredCount = questions.length - getAnsweredCount();

    if (unansweredCount > 0) {
      Modal.confirm({
        title: "Submit Quiz?",
        icon: <ExclamationCircleOutlined />,
        content: `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`,
        okText: "Submit Anyway",
        cancelText: "Continue Quiz",
        onOk: () => submitQuiz(),
      });
    } else {
      Modal.confirm({
        title: "Submit Quiz?",
        icon: <CheckCircleOutlined />,
        content: "All questions have been answered. Ready to submit your quiz?",
        okText: "Submit Quiz",
        cancelText: "Review Answers",
        onOk: () => submitQuiz(),
      });
    }
  };

  const submitQuiz = () => {
    setIsSubmitting(true);

    const results: QuizResult[] = questions.map((question) => {
      const userAnswer = answers[question.id];
      const isCorrect =
        question.type === "multiple-choice"
          ? userAnswer === question.correctAnswer
          : undefined; // Essays are not auto-graded

      return {
        questionId: question.id,
        userAnswer: userAnswer || "",
        isCorrect,
      };
    });

    notification.success({
      message: "Quiz Submitted Successfully!",
      description: "Your answers have been recorded.",
      placement: "topRight",
    });

    setTimeout(() => {
      onSubmit(results);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleTimeUp = () => {
    notification.warning({
      message: "Time's Up!",
      description:
        "The quiz time has expired. Submitting your answers automatically.",
      placement: "topRight",
    });
    submitQuiz();
    onTimeUp();
  };

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Timer */}
      <QuizTimer
        duration={duration}
        onTimeUp={handleTimeUp}
        isActive={!isSubmitting}
      />

      {/* Progress */}
      <QuizProgress
        totalQuestions={questions.length}
        answeredQuestions={getAnsweredCount()}
        currentQuestion={currentQuestion}
        onQuestionJump={handleQuestionJump}
        answers={answers}
      />

      {/* Question Card */}
      <QuestionCard
        question={{
          ...currentQ,
          userAnswer: answers[currentQ.id],
        }}
        questionNumber={currentQuestion + 1}
        onAnswerChange={handleAnswerChange}
      />

      {/* Navigation */}
      <Card className="mt-4">
        <div className="flex justify-between items-center">
          <Button
            icon={<LeftOutlined />}
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            size="large"
          >
            Previous
          </Button>

          <Space>
            <Button
              type="primary"
              danger
              onClick={handleSubmitQuiz}
              loading={isSubmitting}
              size="large"
              icon={<CheckCircleOutlined />}
            >
              Submit Quiz
            </Button>
          </Space>

          <Button
            icon={<RightOutlined />}
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            size="large"
            type="primary"
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  );
};
