//// Singelton pattern


class Coffee {
    constructor(price, type, milk) {
        this.price = price;
        this.type = type;
        this.milk = milk || fasle
    };
    getCoffee() {
        console.log(`this is a coffee of price${this.price} which is a type of ${this.type} with milk added ${this.milk}`)
    }
}


class CoffeeBuilder {

    setPrice(price) {
        this.price = price;
        return this
    };

    settype(type) {
        this.type = type;
        return this
    }
    setMilk(milk) {
        this.milk = milk;
        return this
    };

    build() {
        return new Coffee(this.price, this.type, this.milk)
    }
};

const coffeeBuilder = new CoffeeBuilder().setPrice(200).settype('milkcoffee').setMilk(true).build();
coffeeBuilder.getCoffee()
