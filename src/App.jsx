import { Component } from 'react';
import './App.css'
import { Statistics } from './components/Statistics/Statistics';
import { Section } from './components/Section/Section';
import { FeedbackOptions } from './components/FeedbackOptions/FeedbackOptions';

class App extends Component {

  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  onChange = (key) => {
    this.setState(prevState => ({ [key]: prevState[key] + 1 }))
  }

  countTotalFeedback = () => {
    return this.state.good + this.state.neutral + this.state.bad
  }

  countPositiveFeedbackPercentage = () => {
    const total = this.countTotalFeedback()
    if (total !== 0) {
      return (this.state.good * 100) / this.countTotalFeedback();
    } else {
      return 0;
    }
  }
  

  render() {
    return (
      <>
        <Section title={"Please leave feedback"}>
          <FeedbackOptions
            options={{ good: "good", neutral: "neutral", bad: "bad" }}
            onLeaveFeedback={this.onChange}
          />
        </Section>
        <Section title={"Statistics"}>
          <Statistics
            good={this.state.good}
            neutral={this.state.neutral}
            bad={this.state.bad}
            total={this.countTotalFeedback()}
            positivePercentage={this.countPositiveFeedbackPercentage()}
          />
        </Section>
      </>
    );
  }
}

export default App
