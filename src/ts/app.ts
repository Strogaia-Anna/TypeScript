import Cart from "./cart";
import { Movie } from "./movie";

const cart = new Cart();
console.log(cart.items);

cart.add(new Movie(
    100,
    1,
    "Avengers",
    "Мстители",
    true,
    "image path",
    2012,
    "США",
    "Avengers Assemble!",
    ["фантастика", "боевик", "фэнтези", "приключения", "семейный"],
    137
));

console.log(cart.items);