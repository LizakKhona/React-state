import s from "./FeedbackOptions.module.css"


export const FeedbackOptions = ({
  onGoodChange,
  onNeutralChange,
  onBadChange,
}) => {
  return (
    <ul className={s.list}>
      <button onClick={onGoodChange} className={s.btn}>
        Good
      </button>
      <button
        onClick={onNeutralChange}
        className={s.btn}
      >
        Neutral
      </button>
      <button onClick={onBadChange} className={s.btn}>
        Bad
      </button>
    </ul>
  );
};