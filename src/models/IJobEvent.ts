export interface IJobEvent {
    jobName?: string;
    jobStatus?: string;
    jobEndTime?: Date;
    eventName?: string;
    eventDetails: string;
    eventDate?: Date;
}
