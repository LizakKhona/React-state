import { useContext } from "react";
import s from "./FeedbackOptions.module.css"
import { StatisticsContext } from "../StatisticsContext/StatisticsContext";


export const FeedbackOptions = ({
  // onGoodChange,
  // onNeutralChange,
  // onBadChange,
}) => {

  const {good, setGood, neutral, setNeutral, bad, setBad} = useContext(StatisticsContext)

  return (
    <ul className={s.list}>
      <button onClick={() => setGood(good + 1)} className={s.btn}>
        Good
      </button>
      <button onClick={() => setNeutral(neutral + 1)} className={s.btn}>
        Neutral
      </button>
      <button onClick={() => setBad(bad + 1)} className={s.btn}>Bad</button>
    </ul>
  );
};