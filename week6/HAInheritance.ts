import { selectors } from "@playwright/test"

class WebComponent{
    selector:string;
    constructor(selector:string){
     this.selector="selectors";
    }
    click():void{
        console.log(`clicking on component:${this.selector}`);

    }
    focus():void{
        console.log(`focusing on component:${this.selector}`);
    }


}
class Button extends WebComponent{
    override click():void{
        console.log(`button clicked:${this.selector}`)

    }

}
class TextInput extends WebComponent{
    value:String="";
    enterText(text:string){
        console.log(`"enterText:"${text} into:${this.selector}`);
    }
}
function  testComponents():void{
    const button=new Button("#loginbutton");
    const textinput=new TextInput("AbithaSriram");
    button.click();
    textinput.enterText("Abitha");
    textinput.focus();
}testComponents()
