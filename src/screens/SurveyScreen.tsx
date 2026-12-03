import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { ScreenHeader } from '../components';
import { surveys } from '../data';

type Answers = Record<string, string>;

type Props = {
  onBack: () => void;
  onSubmit: (answers: Answers, comment: string) => void;
  notify: (text: string) => void;
};

export function SurveyScreen({ onBack, onSubmit, notify }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);

  const survey = surveys[step];
  const isLast = step === surveys.length - 1;

  const next = () => {
    const unanswered = survey.questions.find((question) => !answers[question.id]);
    if (unanswered) {
      notify('すべての質問に答えてください');
      return;
    }
    if (isLast) {
      onSubmit(answers, comment.trim());
      setDone(true);
    } else {
      setStep(step + 1);
    }
  };

  const back = () => (step > 0 && !done ? setStep(step - 1) : onBack());

  if (done) {
    return (
      <div className="inner-screen survey-screen">
        <ScreenHeader title="アンケート" />
        <section className="survey-done">
          <span className="survey-done-icon"><Check size={44} strokeWidth={3} /></span>
          <h3>ご協力ありがとうございました!</h3>
          <p>いただいた声は、なごまるをもっと<br />便利にするために役立てます。</p>
          <img src="/character-bus.webp" alt="なごまるくん" />
          <button className="primary-button" onClick={onBack}>ホームへ戻る <ChevronRight size={19} /></button>
        </section>
      </div>
    );
  }

  return (
    <div className="inner-screen survey-screen">
      <ScreenHeader title="アンケート" onBack={back} />
      <section className="survey-body">
        <div className="survey-steps" aria-label={`${surveys.length}つ中${step + 1}つ目`}>
          {surveys.map((item, index) => (
            <span key={item.id} className={index === step ? 'survey-step active' : index < step ? 'survey-step finished' : 'survey-step'}>
              <i>{index + 1}</i>
              {item.title}
            </span>
          ))}
        </div>
        <p className="survey-lead">{survey.lead}</p>

        {survey.questions.map((question, index) => (
          <fieldset className="survey-question-block" key={question.id}>
            <legend>Q{index + 1}. {question.text}</legend>
            {question.options.map((option) => (
              <label className="survey-option" key={option}>
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[question.id] === option}
                  onChange={() => setAnswers({ ...answers, [question.id]: option })}
                />
                <span className="survey-radio" />
                {option}
              </label>
            ))}
          </fieldset>
        ))}

        {isLast && (
          <label className="survey-comment">
            <span>ご意見・ご感想（自由に書いてください）</span>
            <textarea
              value={comment}
              maxLength={200}
              rows={3}
              placeholder="例:こんなキャラがいたらうれしい"
              onChange={(event) => setComment(event.target.value)}
            />
          </label>
        )}

        <button className="primary-button survey-next" onClick={next}>
          {isLast ? '送信する' : '次へ'} <ChevronRight size={19} />
        </button>
      </section>
    </div>
  );
}
