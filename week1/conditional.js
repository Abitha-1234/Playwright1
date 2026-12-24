function launchbrowser(){
    let browser = "chrome";
    if (browser=="chrome"){
        console.log("chrome browser is launched")
    }
    else{
        console.log("unsupported browser")
    }
}launchbrowser()

function runTest(){
    let testStatus="Smoke";
    switch(testStatus){
        case "Smoke":
            console.log("Smoke test is executed")
            break;
            case "Regression":
                console.log("Regression test is executed")
                break;
                case "sanity":
                    console.log("Sanity test is executed")
                    break;
        default:
            console.log("Unknown test status")
    }
}runTest()