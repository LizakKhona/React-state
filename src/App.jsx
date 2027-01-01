import './App.css'
import { Statistics } from './components/Statistics/Statistics';
import { Section } from './components/Section/Section';
import { FeedbackOptions } from './components/FeedbackOptions/FeedbackOptions';
import { useState } from 'react';
import {StatisticsContextProvider} from "./components/StatisticsContextProvider/StatisticsContextProvider"
import {StatisticsContext} from "./components/StatisticsContext/StatisticsContext"

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0) 
  

  // const onGoodChange = () => {
  //   setGood(good + 1)
  // }
  // const onNeutralChange = () => {
  //   setNeutral(neutral + 1)
  // }
  // const onBadChange = () => {
  //   setBad(bad + 1)
  // }
  
  

  // state = {
  //   good: 0,
  //   neutral: 0,
  //   bad: 0,
  // };

  // const onChange = (key) => {
  //   this.setState(prevState => ({ [key]: prevState[key] + 1 }))
  // }

  // const countTotalFeedback = () => {
  //   return good + neutral + bad;
  // };

  // const countPositiveFeedbackPercentage = () => {
  //   const total = countTotalFeedback()
  //   if (total !== 0) {
  //     return (good * 100) / countTotalFeedback();
  //   } else {
  //     return 0;
  //   }
  // }
  
  return (
    <StatisticsContextProvider>
      <StatisticsContext value={{good, setGood, neutral, setNeutral, bad, setBad}}>
        <Section title={"Please leave feedback"}>
          <FeedbackOptions
            // options={{ good: "good", neutral: "neutral", bad: "bad" }}
            // onGoodChange={onGoodChange}
            // onNeutralChange={onNeutralChange}
            // onBadChange={onBadChange}
            // onLeaveFeedback={onChange}
          />
        </Section>
        <Section title={"Statistics"}>
          <Statistics
            // good={good}
            // neutral={neutral}
            // bad={bad}
            // total={countTotalFeedback()}
            // positivePercentage={countPositiveFeedbackPercentage()}
          />
        </Section>
      </StatisticsContext>
    </StatisticsContextProvider>
  );
}

export default App
