/**
 * @module makefun-agentquest-sentence
 * @path ventures/makefun/agentquest/main.ts
 * @description Prints one actionable sentence: how to grow AgentQuest via its badge and
 *              daily check-in loop. make.fun bounty artifact, not dsh project code.
 * @tier external
 * @zone external-artifact (make.fun bounty submission)
 * @skill print_one_sentence (console.log a single actionable sentence)
 * @rule one_reading P0 — one sentence, plain English, understandable on a single reading
 * @rule ties_badge_and_checkin P0 — must name both the badge and the check-in action
 * @rule no_input_read P0 — prints only; reads no input data
 * @state stable
 * @metric stdout_sentence_len
 */
console.log(
  'Show "2 more check-ins to <next badge>" on the check-in button itself, so every daily tap names the badge it is building toward and the streak has a finish line the user can see.'
);
