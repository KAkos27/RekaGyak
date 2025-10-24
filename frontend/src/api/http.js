import { httpClient } from "./axios";

export const fetchData = async () => {
    const { data } = await httpClient.get("users");

    return data;
};

export const postData = async (payload) => {
    await httpClient.post("users", payload);
};

export const deleteData = async (id) => {
    await httpClient.delete("users/" + id);
};
