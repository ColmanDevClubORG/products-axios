export interface Rating {
//TODO
 rate : number;
 count : number
}

export interface Product {
//TODO
id:number;
title : string;
price: number;
description : string;
image: string;
rating: Rating;
category : Category
}

export interface Category {
//TODO
category : string;
}
