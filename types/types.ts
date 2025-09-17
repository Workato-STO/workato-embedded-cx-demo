import type {Provider} from "~/data/providers";

export interface GroupWithProviders {
    groupName: string;
    providers: Array<Provider>;
};

export interface Recipe {
    id: number;
    name: string;
    description: string;
    applications: Array<string>;
    updated_at: string;
}

export interface Connection {
    id: number;
    name: string;
    authorization_status: string,
    provider: string;
}