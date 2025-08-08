import { IMovie } from "./imovie";

export class Movie implements IMovie {
    readonly price: number;
    readonly id: number;
    readonly name: string;
    readonly localName: string;
    readonly imax: boolean;
    readonly imagePath: string;
    readonly year: number;
    readonly country: string;
    readonly slogan: string;
    readonly genre: Array<string>;
    readonly duration: number;

    constructor(price: number, id: number, name: string, localName: string, imax: boolean, imagePath: string, year: number, country: string, slogan: string, genre: Array<string>, duration: number) {
        this.price = price;
        this.id = id;
        this.name = name;
        this.localName = localName;
        this.imax = imax;
        this.imagePath = imagePath;
        this.year = year;
        this.country = country;
        this.slogan = slogan;
        this.genre = genre;
        this.duration = duration;
    }
}