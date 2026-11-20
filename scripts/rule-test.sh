#!/usr/bin/env bash
# The rule test: give your agent the same task a few times, each in a fresh session,
# and count how often it breaks a rule.
#
#   scripts/rule-test.sh "<task>" "<what breaking the rule looks like>" [folder] [runs]
#
# The second argument is a regular expression, checked against every line the agent adds
# (a line where only the spacing changed doesn't count).
# Each run's changes are thrown away afterwards, so commit your own work first.
# It runs Claude Code. For another agent, set RULE_TEST_AGENT to its command,
# for example RULE_TEST_AGENT="codex exec --sandbox workspace-write".
set -euo pipefail

task=$1
broken=$2
folder=${3:-.}
runs=${4:-3}

run_agent() {
  if [ -n "${RULE_TEST_AGENT:-}" ]; then
    $RULE_TEST_AGENT "$1"
  else
    claude -p "$1" --permission-mode acceptEdits --allowedTools "Bash(npm run *)" "Bash(npm test)"
  fi
}

if [ -n "$(git status --porcelain)" ]; then
  echo "Commit or stash your changes first, because each run is thrown away."
  exit 1
fi

mkdir -p .rule-test
rm -f .rule-test/run-*
broke=0

for run in $(seq 1 "$runs"); do
  run_agent "$task" > ".rule-test/run-$run.log" 2>&1 || true
  git add --all --intent-to-add
  git diff > ".rule-test/run-$run.diff"
  hits=$(git diff -w -- "$folder" | grep '^+[^+]' | grep -E "$broken" || true)
  if [ ! -s ".rule-test/run-$run.diff" ]; then
    echo "Run $run: no changes"
  elif [ -n "$hits" ]; then
    broke=$((broke + 1))
    echo "Run $run: broke the rule"
    echo "$hits" | head -3 | sed 's/^+[[:space:]]*/    /'
  else
    echo "Run $run: kept the rule"
  fi
  git reset --quiet --hard
  git clean --quiet -fd
done

echo "$broke of $runs runs broke the rule. Each run's changes are in .rule-test/"
