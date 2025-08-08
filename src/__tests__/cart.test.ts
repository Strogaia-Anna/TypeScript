import Cart from '../ts/cart';
import { Movie } from '../ts/movie';

test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('should be sum ex discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    100, 
    1, 
    "Avangers",
    "Мстители",
    true,
    "image path",
    2012,
    "США",
    "Avengers Assemble!",
    ["фантастика", "боевик", "фэнтези", "приключения", "семейный"],
    137)
  cart.add(movie);
  cart.add(movie);
  const result = cart.calcTotalCostExDiscount();
  expect(result).toBe(200);
});

test('should be sum with discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    100, 
    1, 
    "Avangers",
    "Мстители",
    true,
    "image path",
    2012,
    "США",
    "Avengers Assemble!",
    ["фантастика", "боевик", "фэнтези", "приключения", "семейный"],
    137)
  cart.add(movie);
  cart.add(movie);
  const result = cart.calcTotalCostWithDiscount(10);
  expect(result).toBe(180);
});

test('should be delete by id', () => {
    const cart = new Cart();
    const movie = new Movie(
        100, 
        1, 
        "Avangers",
        "Мстители",
        true,
        "image path",
        2012,
        "США",
        "Avengers Assemble!",
        ["фантастика", "боевик", "фэнтези", "приключения", "семейный"],
        137
    );

    const movie1 = new Movie(
        100, 
        2, 
        "Avangers",
        "Мстители",
        true,
        "image path",
        2012,
        "США",
        "Avengers Assemble!",
        ["фантастика", "боевик", "фэнтези", "приключения", "семейный"],
        137
    );
    cart.add(movie);
    cart.add(movie1);
    cart.deleteById(1);
    expect(cart.items.length).toBe(1);
});