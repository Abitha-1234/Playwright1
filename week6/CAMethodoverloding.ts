class textbox{

    // Method overloading signatures
    fill(text:string):void;
    fill(text: string, locator: string):void;
        // Single implementation
        fill(text:string,locator?:string):void{
            if(locator){
                console.log(`filling "${text}"into locator"${locator}`);
            }else{
                console.log(`filling "${text}"`);
            }

            }
        }
// Create object
const obj1=new textbox();

// Calling with one parameter
obj1.fill("Abitha");
//// Calling with two parameters
obj1.fill("Abitha","#usename")