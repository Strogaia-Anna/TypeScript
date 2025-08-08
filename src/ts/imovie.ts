import Buyable from "./Buyable";

export interface IMovie extends Buyable {
    localName: string,
    imax: boolean,
    imagePath: string,
    year: number,
    country: string,
    slogan: string,
    genre: Array<string>,
    duration: number
}