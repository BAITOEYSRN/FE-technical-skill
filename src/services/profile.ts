import api from "./api";
import type {  GetListProfileResponse, CreateProfile } from "../types/profile";
import type { Response } from "../types/response";

export const getListProfile = async () => {
    const response = await api.get<GetListProfileResponse>("/list");
    if (response.status !== 200) {
        throw new Error(response.data.message);
    }
    const data = response.data.result;
    return data;
};


export const getUserById = async (id: string) => {
    const response = await api.get<GetListProfileResponse>(`/${id}`);
    if (response.status !== 200) {
        throw new Error(response.data.message);
    }
    const data = response.data.result;
    return data;
};

export const createUser = async (user: CreateProfile) => {
    const response = await api.post<Response<CreateProfile>>("", user);
    if (response.status !== 200) {
        throw new Error(response.data.message);
    }
    const data = response.data.data;
    return data;
};