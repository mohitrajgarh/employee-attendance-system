
export type Role =
    | "INTERN"
    | "FRONTEND DEVELOPER"
    | "BACKEND DEVELOPER"
    | "FULL-STACK DEVELOPER"
    | "UI/UX DESIGNER"
    | "GRAPHIC DESIGNER"
    | "MARKETING";

export interface Employee {
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    dob: string | null;
    joiningDate: string | null;
    role: Role | null;
    createdAt?: Date | null;
}