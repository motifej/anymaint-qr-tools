// Minimal enum copies required for api.types local models typing
export enum AZURE_BACKUP_TYPE {
  DAILY = "DAILY",
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
}

export enum BACKUP_TYPE {
  LOCAL = "LOCAL",
  AZURE = "AZURE",
  REGULAR = "REGULAR",
}

export enum EVENT_STATUS {
  ACTIVE = "ACTIVE",
  CLOSED = "CLOSED",
}

export enum CHECKLIST_TYPE {
  TOOL = "TOOL",
  EVENT = "EVENT",
  CHECKLIST = "CHECKLIST",
}

export enum REPORT_FREQUENCY {
  DAILY = "DAILY",
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  QUARTERLY = "QUARTERLY",
  YEARLY = "YEARLY",
}

export enum MEASUREMENT_STATUS {
  MISSING_VALUE = 1,
  IN_TOLERANCE = 2,
  OUT_OF_TOLERANCE = 3,
}

export enum MEASUREMENT_TYPE {
  AUTO_SCHEDULED = "auto-scheduled",
  MANUALLY = "manually",
}

export enum USL_KIND {
  ABSOLUTE = "ABSOLUTE",
  RELATIVE = "RELATIVE",
  LESSER = "<",
  LESSER_EQUAL = "<=",
  GREATER = ">",
  GREATER_EQUAL = ">=",
}

export enum SORT_BY {
  CREATED_AT = "createdAt",
  UPDATED_AT = "updatedAt",
  ID_NUM = "id_num",
}

export enum LSL_KIND {
  GREATER = ">",
  GREATER_EQUAL = ">=",
  LOWER = "<",
  LOWER_EQUAL = "<=",
}

export enum MEASUREMENT_EDIT_TYPE {
  NO_LIMIT = "no-limit",
  NO_EDIT = "no-edit",
  MANUAL = "manual",
  BY_RESULT = "by-result",
}

export enum FUNCTION_TYPE {
  AVERAGE = "average",
  MAX = "max",
  MIN = "min",
  MEDIAN = "median",
}

export enum FORMULA_MEASUREMENT_TYPE {
  TARGET = "target",
  RESULT = "result",
}

export enum WEEK_PERIOD {
  LAST_WEEK = "last-week",
  THIS_WEEK = "this-week",
  PREVIOUS_WEEK = "previous-week",
}

export enum MONTH_PERIOD {
  LAST_MONTH = "last-month",
  THIS_MONTH = "this-month",
  PREVIOUS_MONTH = "previous-month",
}

export enum YEAR_PERIOD {
  LAST_YEAR = "last-year",
  THIS_YEAR = "this-year",
  PREVIOUS_YEAR = "previous-year",
}

export enum KPI {
  FAILURES = "failures",
  IDLE = "idle",
  MAINTENANCE = "maintenance",
  PARTS = "parts",
  PM = "pm",
  FM_LAST_MONTH = "fm_last_month",
  PM_LAST_MONTH = "pm_last_month",
  DOWN_TIME_HOURS = "down_time_hours",
}

export enum DASHBOARD_CHART {
  MTBF = "mtbf",
  MTTR = "mttr",
  AVAILABILITY = "availability",
  DOWNTIME = "downtime",
  DOWN_TIME = "downtime",
  PM = "pm",
  FM = "fm",
  SLA = "sla",
  DOWN_TIME_HOURS = "down_time_hours",
}

export enum REPORT_CHART {
  MONTHLY_DOWNTIME = "monthlyDowntime",
  PLANNED_VS_ACTUAL_PM = "plannedVsActualPm",
  FAILURES_EACH_MONTH = "failuresEachMonth",
  EVENTS_BY_TYPE = "eventsByType",
  PM_FM_WORK_HOURS = "pmFmWorkHours",
}

export enum AUTO_COMPLETE_TOOl {
  NONE = "none",
  JS = "js",
  BROWSER = "browser",
}

export enum CHART_TYPE {
  BAR = "bar",
  PIE = "pie",
  LINE = "line",
}


