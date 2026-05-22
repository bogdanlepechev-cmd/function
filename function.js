function Maxfind(arr) { // Функция чтобы при пустом значении не возвращало "infinity"
    if (arr.length === 0) { // Условие
        return "Массив пустой"
    }
    return Math.max(...arr); // Функция которая сравнивает числа и определяет наибольшее из них
}

console.log(Maxfind ([20, 7, 15, 4])); // Наибольшее здесь 20
console.log(Maxfind ([8, 3, 19, 31])); // Наибольшее здесь 31
console.log(Maxfind ([])); // Нет значений поэтому массив пустой
console.log(Maxfind ([14, 17])); // Наибольшее здесь 17
console.log(Maxfind (["dasf"])); // Это текст, покажет NaN
console.log(Maxfind ([-100, -15, -2])); //Отрицательное ближе к нулю больше, поэтому -2
console.log(Maxfind ([true, false])); //Здесь true == 1, false == 0, поэтому покажет 1