import type { Response } from "./response";
import type dayjs from "dayjs";
export interface CreateProfile {
    first_name: string;
    last_name: string;
    date_of_birth: string;
    age: number;
    address: string;
}
export interface GetListProfile {
    id: string;
    first_name: string;
    last_name: string;
    date_of_birth: dayjs.Dayjs;
    age: number;
    address: string;
}

export interface GetListProfileResponse extends Response<GetListProfile[]> {
    status: string;
    message: string;
    result: GetListProfile[];
}