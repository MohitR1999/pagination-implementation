type Product = {
    id: number;
    title: string;
    description: string;
    images: Array<string>;
    thumbnail: string;
}

type ProductResponse = {
    products: Array<Product>;
    total: number;
    skip: number;
    limit: number;
}

export type { Product, ProductResponse }