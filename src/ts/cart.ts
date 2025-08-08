import { Movie } from "./movie";

export default class Cart {
    private _items: Movie[] = [];

    add(item: Movie): void {
        this._items.push(item);
    }

    get items(): Movie[] {
        return [...this._items]; 
    }

    //Функция, считающая суммарную стоимость (без учёта скидки)
    calcTotalCostExDiscount(): number {
        let sum: number = 0;
        for (let item of this._items) {
            sum += item.price;
        }
        return sum;
    }

    //Функция, считающая суммарную стоимость (с учётом скидки)
    calcTotalCostWithDiscount(discount: number): number {
        let sum: number = this.calcTotalCostExDiscount();
        return sum - (discount / 100) * sum;
    }

    //Функция, позволяющая удалять уже добавленный в корзину объект по полю id
    deleteById(id: number): void {
        let index: number | null = null;
        for (let i = 0; i < this._items.length; i++) {
            if (this._items[i].id === id) {
                index = i;
                break;
            }
        }
        if (index !== null) {
            this._items.splice(index, 1);
        }
    }
}