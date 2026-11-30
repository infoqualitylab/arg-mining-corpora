
const TASK_COLOR_MAP: Record<string, string> = {
  "Argument Component Segmentation": "#3b82f6",
  "Argument Component Type Classification": "#3b82f6",
  "Argument Relation Identification": "#3b82f6",
  "Argument Relation Type Classification": "#3b82f6",
  "Claim Extraction with Stance Classification": "#3b82f6",

  "Maximal Argument Quality Assessment": "#ef4444",
  "Minimal Argument Quality Assessment": "#ef4444",
  "Argument Type Identification": "#ef4444",
  "Argument Summarization": "#ef4444",

  "Other": "#f59e0b",
  "None": "#f59e0b",
};

function getTaskColor(task: string) {
  return TASK_COLOR_MAP[task] || "#64748b";
}

export { getTaskColor, TASK_COLOR_MAP };
