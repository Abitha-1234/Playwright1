import {test, expect } from "@playwright/test";
import { UPI,CreditCard,NetBanking} from "./CAinterface";
test("payment details",async()=>{

const method=new UPI();
method.pay(5000);
const method1=new CreditCard();
method1.pay(10000);
const method2=new NetBanking();
method2.pay(15000); 


})