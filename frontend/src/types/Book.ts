export interface IBook {
    _id: string;
    title: string;
    description?: string;
    cover?: number;
    coverUrl?: string;
    author?: string[];
    openLibraryId?: string;
    price: number;
    first_publish_year?: number;
    source?: 'openlibrary' | 'manual';
    createdAt?: Date;
    isInFavorites?: boolean;
}
export interface IOpenLibraryBookDoc {
    title: string;
    openLibraryId: string;
    author?: string[];
    first_publish_year?: number;
    isbn?: string;
    cover?: number;
    coverUrl?: string;
}

export interface IOpenLibrarySearchBackendResult {
    docs: IOpenLibraryBookDoc[];
}

export interface IBookCreate {
    _id?: string;
    title: string;
    description?: string;
    cover?: number;
    coverUrl?: string;
    author?: string[];
    openLibraryId?: string;
    price: number;
    first_publish_year?: number;
    source?: 'openlibrary' | 'manual';
}

export interface IBook extends IBookCreate {
    _id: string;
    createdAt?: Date;
}


