import { setLessonDone, useProgress } from '../lib/progress.ts';

interface Props {
  lessonId: string;
  exercise?: { title: string; href: string; id: string };
  next?: { title: string; href: string };
}

export default function LessonFooter({ lessonId, exercise, next }: Props) {
  const progress = useProgress();
  const done = !!progress.lessons[lessonId];
  const exerciseBest = exercise ? progress.problems[exercise.id]?.best : undefined;

  return (
    <div className="lesson-foot">
      {exercise && (
        <div className="lesson-step">
          <p className="lesson-step-label">課後練習</p>
          <a className="btn btn-primary" href={exercise.href}>
            做「{exercise.title}」
          </a>
          {exerciseBest !== undefined && <span className={`chip ${exerciseBest >= 100 ? 'chip-ok' : 'chip-none'}`}>{exerciseBest} 分</span>}
        </div>
      )}
      <div className="lesson-step">
        <p className="lesson-step-label">這一課</p>
        <button type="button" className="btn" aria-pressed={done} onClick={() => setLessonDone(lessonId, !done)}>
          {done ? '已讀完（按一下取消）' : '標記為已讀完'}
        </button>
      </div>
      {next && (
        <div className="lesson-step">
          <p className="lesson-step-label">下一課</p>
          <a className="btn" href={next.href}>
            {next.title}
          </a>
        </div>
      )}
    </div>
  );
}
