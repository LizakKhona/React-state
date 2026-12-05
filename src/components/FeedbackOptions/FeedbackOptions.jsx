import s from "./FeedbackOptions.module.css"


export const FeedbackOptions = ({ options, onLeaveFeedback }) => {
  return (
    <ul className={s.list}>
      <button onClick={() => onLeaveFeedback(options.good)} className={s.btn}>
        Good
      </button>
      <button onClick={() => onLeaveFeedback(options.neutral)} className={s.btn}>
        Neutral
      </button>
      <button onClick={() => onLeaveFeedback(options.bad)} className={s.btn}>
        Bad
      </button>
    </ul>
  );
};