class order{
    //create properties
     productName: string;
     orderId: number;
     price: number;

//create parameterized constructor
constructor(name:string,id:number,price:number){
this.productName="name";
this.orderId=id;
this.price=price;
console.log("Order created successfully for: ",this.productName);
}
//create method name

placeOrder() {
    console.log( `Order placed for ${this.productName} with order id: ${this.orderId}`);
}
cancelOrder(){
    console.log(`cancel order: ${this.productName} with order id:${this.orderId}`);
}



}

const order1 = new order("iPhone 16", 123, 45000);
order1.placeOrder()
order1.cancelOrder()

/*parameter        property
   ↓                ↓
 name       →   this.productName
 id         →   this.orderId
 price      →   this.price*/