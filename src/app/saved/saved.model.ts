export interface SavedItem {
    id: number;
    object_id: string;
    object_name: string;
    source: string;
}

export interface SaveItemRequest {
    objectId: string;
    objectName: string;
    source: string;
}