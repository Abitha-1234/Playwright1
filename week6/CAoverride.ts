class browser{
    browserversion(){
        console.log("browserversion 3.2");
    }
}

class chrome extends browser{
    browserversion(){
        console.log("browserversion 5.8");
    }
}
const chrome1=new browser()
chrome1.browserversion()