export interface ObjectData {
    [key: string]: string | number | boolean | null;
}

export interface ApiObject {
    id: string;
    name: string;
    data: ObjectData | null;
}

export interface CreateObjectRequest {
    name: string;
    data: ObjectData;
}

export interface UpdateObjectRequest {
    name: string;
    data: ObjectData;
}