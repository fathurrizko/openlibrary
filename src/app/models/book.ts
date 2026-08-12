export interface Book {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
}

export interface BookDetails {
    key: string;
    title: string;
    description?: string | { value: string };
    first_publish_date?: string;
    covers?: number[];
    subjects?: string[];
    subject_people?: string[];
    subject_places?: string[];
}

