import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ParentPassBooking {
    passType: PassType;
    numberOfEntries: bigint;
    timestamp: bigint;
    phoneNumber: string;
    childName?: string;
    parentName: string;
    passPrice: bigint;
    schoolName?: string;
}
export interface ParticipantRegistration {
    age: bigint;
    branch: string;
    studentName: string;
    extraParentsCount: bigint;
    selectedActivities: Array<string>;
    whatsappNumber: string;
    gender: Gender;
    timestamp: bigint;
    phoneNumber: string;
    schoolClass: bigint;
    registrationFee: bigint;
    parentName: string;
    schoolName: string;
}
export enum Gender {
    other = "other",
    female = "female",
    male = "male"
}
export enum PassType {
    premium = "premium",
    basic = "basic"
}
export interface backendInterface {
    getAllParentPassBookings(): Promise<Array<ParentPassBooking>>;
    getAllParticipantRegistrations(): Promise<Array<ParticipantRegistration>>;
    getTotalRegistrationCounts(): Promise<{
        participantRegistrations: bigint;
        parentPassBookings: bigint;
    }>;
    submitParentPassBooking(booking: ParentPassBooking): Promise<bigint>;
    submitParticipantRegistration(registration: ParticipantRegistration): Promise<bigint>;
}
