import type { WorkflowStep, StepStatus } from "../types/workflow";

export function getReadySteps(
  steps: WorkflowStep[],
  stepStatus: Record<string, StepStatus>,
): WorkflowStep[] {
  const arr: WorkflowStep[] = [];
  const compSet = new Set();
  for (const key in stepStatus) {
    if (stepStatus[key] === "COMPLETED") {
      compSet.add(key);
    }
  }
  for (const step of steps) {
    if (!step.dependsOn && !compSet.has(step.id)) {
      arr.push(step);
      return arr;
    }
    if (!step.dependsOn) {
      continue;
    }
    if (step.dependsOn.length > compSet.size) {
      continue;
    }
    let containsall = true;
    for (const el of step.dependsOn) {
      if (!compSet.has(el)) {
        containsall = false;
        break;
      }
    }
    if (containsall) {
      arr.push(step);
    }
  }

  return arr;
}
