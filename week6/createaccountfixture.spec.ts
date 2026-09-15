import test from "playwright/test";
import { test1 } from "../../Utils/customfixture1";
import dotenv from "dotenv";


dotenv.config({path:'data/qa.env'})
test1('POM using customfixture',async({loginfix,welfix,homefix,accountfix,createaccountfix,verifyaccountfix})=>{
    await loginfix.loadUrl(process.env.L_URL as string)
        await loginfix.Entercretencial(process.env.L_UserName as string,
            process.env.L_Password as string
        )
        await loginfix.clickonlogin()
    await welfix.clickoncrmsfa()
    await homefix.clickonAccount()
    await accountfix.clickoncreateaccount()
 await createaccountfix.Entermanituarydata()
 await createaccountfix.clickoncreateaccountbutton()
 await verifyaccountfix.verifyaccount()

})