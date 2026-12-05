import { Notification } from "../Notification/Notification";
import s from "./Statistics.module.css"

export const Statistics = ({ good, neutral, bad, total, positivePercentage }) => {
  return (
    <>
      {total !== 0 && (
        <ul className={s.list}>
          <li>Good: {good}</li>
          <li>Neutral: {neutral}</li>
          <li>Bad: {bad}</li>
          <li>Total: {total}</li>
          <li>Positive: {Math.round(positivePercentage)}%</li>
        </ul>
      )}
      {total === 0 && <Notification message="There is no feedback"></Notification>}
    </>
  );
};