/*create abstract class 
fill() -> implement
clear()->implement
locator()-> unimplement
frame() -> unimplement

create another concrete class 
-> implement methods
-> create object and call the methods*/ 
abstract class website{
    //fill() -> implement
    fill():void{
        console.log("fill the text");
    }
//clear()->implement
clear():void{
    console.log("clear the text");
}
    abstract locator():void;
    abstract frame():void;


    }
    class concrete extends website{

    locator():void{
        console.log("locator #username");
    }
    frame(): void {
        console.log("frame #frame")
    }

    }
    const obj=new concrete()
    obj.fill();
    obj.clear();
    obj.locator();
    obj.frame();

