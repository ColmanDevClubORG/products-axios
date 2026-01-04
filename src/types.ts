// export interface Rating {
//     count: number;
//     rate: number;
// }

export interface Product {
    title: string;
    category: string;
    description: string;
    id: string;
    image: string;
    price: number;
    rating:{
        rate: number;
        count: number;
    }
}

export interface Category {
    id: string;
    name: string;
}
