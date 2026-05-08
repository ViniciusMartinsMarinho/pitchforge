'use client';

import { getScoreColor, getScoreLabel } from '@/types/analysis';

interface ScoreCardProps {
  label: string;
  score: number;
  icon?: string;
}

export function ScoreCard({ label, score, icon }: ScoreCardProps) {
  const color = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);
  const percentage = (score / 10) * 100;

  return (
    <div className="score-card">
      <div className="score-card-header">
        {icon && <span className="score-icon">{icon}</span>}
        <span className="score-label">{label}</span>
        <span className="score-badge" style={{ backgroundColor: color + '22', color }}>
          {scoreLabel}
        </span>
      </div>

      <div className="score-value" style={{ color }}>
        {score.toFixed(1)}
        <span className="score-max">/10</span>
      </div>

      <div className="score-bar-bg">
        <div
          className="score-bar-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}

interface OverallScoreProps {
  score: number;
}

export function OverallScore({ score }: OverallScoreProps) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const circumference = 2 * Math.PI * 45;
  const dashoffset = circumference - (score / 10) * circumference;

  return (
    <div className="overall-score">
      <div className="overall-score-ring">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#1e293b" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="overall-score-center">
          <span className="overall-score-number" style={{ color }}>
            {score.toFixed(1)}
          </span>
          <span className="overall-score-label">{label}</span>
        </div>
      </div>
      <p className="overall-score-title">Score Geral</p>
    </div>
  );
}
