/*Create an interface Payment with payment method
pay(amount: number): void
create 3 classes with UPI,CreditCard and NetBanking
each class should implement payment method and provide its own implementation*/
export interface payment{
    pay(amount: number): void;
}
export class UPI implements payment{
    pay(amount: number): void{
    console.log(`Amount paid by UPI = ${amount}`);
}
}
export class CreditCard implements payment{
    pay(amount:number):void{
    console.log(`Amount pay by CreditCard=${amount}`);
}
}

export class NetBanking implements payment{
    pay(amount:number):void{
    console.log(`Amount pay by NetBanking=${amount}`)
}
}
