import styles from "./App.module.css";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import { VoteOptions } from "@/components/VoteOptions/VoteOptions";
import { VoteStats } from "@/components/VoteStats/VoteStats";
import type { Votes, VoteType } from "@/types/votes";
import { useState } from "react";
import { Notification } from "@/components/Notification/Notification";

export function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });
  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  const canReset: boolean = totalVotes <= 0 ? false : true;

  function addVote(vote: VoteType) {
    setVotes({
      ...votes,
      [vote]: votes[vote] + 1,
    });
  }
  function resetVotes() {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  }
  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions onVote={addVote} canReset={canReset} onReset={resetVotes} />
      {totalVotes <= 0 ? (
        <Notification />
      ) : (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      )}
    </div>
  );
}
