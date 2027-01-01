import { useContext } from "react";
import { Notification } from "../Notification/Notification";
import s from "./Statistics.module.css"
import { StatisticsContext } from "../StatisticsContext/StatisticsContext";

export const Statistics = () => {
  const { good, neutral, bad } = useContext(StatisticsContext);
  const total = good + neutral + bad;
  const countPositiveFeedbackPercentage = () => {
    if (total !== 0) {
      return Math.round((good * 100) / total);
    } else {
      return 0;
    }
  }

  return (
    <>
      {total !== 0 && (
        <ul className={s.list}>
          <li>Good: {good}</li>
          <li>Neutral: {neutral}</li>
          <li>Bad: {bad}</li>
          <li>Total: {total}</li>
          <li>Positive: {countPositiveFeedbackPercentage()}%</li>
        </ul>
      )}
      {total === 0 && (
        <Notification message="There is no feedback"></Notification>
      )}
    </>
  );
};