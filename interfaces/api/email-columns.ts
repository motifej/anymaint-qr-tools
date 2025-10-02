import { CompanyData } from "./company";
import { FileData } from "./files";

export type EmailColumnData = {
  _id: string;
  company: string | CompanyData;
  logo?: string | FileData;
  name?: string;
  message: string;
  events: string[];
  eventHeader?: {
    primary?: string;
    secondary?: string;
    groupBy?: string;
    sortBy?: string;
  };
  maintenances: string[];
  maintenanceHeader?: {
    primary?: string;
    secondary?: string;
    groupBy?: string;
    sortBy?: string;
  };
  pmCalendars: string[];
  pmCalendarHeader?: {
    primary?: string;
    secondary?: string;
    groupBy?: string;
    sortBy?: string;
  };
  sendReport: boolean;
  sendTo?: string;
  emailFrequency: string;
  weekDay: string;
  monthDay: unknown;
  deliveryTime: string;
  sendToAllUsers: boolean;
  sendToAllWorkers: boolean;
  sendToAllUsersOfDepartments: string[];
  filter?: {
    tool?: string[];
    group?: string[];
    responsible?: string[];
    site?: string[];
    eventKind?: string;
    displayDoneEvents?: boolean;
    displayUnscheduledEvents?: boolean;
    type?: string[];
    customFields?: {
      events?: Array<{
        field?: string | null;
        value?: boolean | null;
      }>;
      maintenances?: Array<{
        field?: string | null;
        value?: boolean | null;
      }>;
      pmCalendars?: Array<{
        field?: string | null;
        value?: boolean | null;
      }>;
    };
  };
  range?: string;
  timeRange?: {
    start?: Date;
    end?: Date;
  };
  isDeleted: boolean;
  pdf: boolean;
  xlsx: boolean;
  emailTable: boolean;
  createdAt: Date;
  updatedAt: Date;
};

