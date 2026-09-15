import test from "playwright/test";
import { test1 } from "../../Utils/customfixture";
import dotenv from "dotenv";

dotenv.config({path:'data/qa.env'})
test1('POM using customfixture',async({loginfix,welfix,homefix,leadfix,createfix,verifyfix})=>{
   console.log(process.env.L_URL as string);
    await loginfix.loadUrl(process.env.L_URL as string)
        await loginfix.Entercretencial(process.env.L_UserName as string,
            process.env.L_Password as string
        )
        await loginfix.clickonlogin()
    await welfix.clickoncrmsfa()
    await homefix.clickonleads()
    await leadfix.clickoncreateleads()
    await createfix.Entermanituarydata()
    await createfix.clickoncreatebutton()
    await verifyfix.verifyleads()


})

// let lp = new loginPage(page)

    // await lp.LoadUrl('https://leaftaps.com/opentaps/control/login')
    // await lp.EnterCredentials('democsr','crmsfa')
    // await lp.ClickonLogin()

    // let wp = new WelcomePage(page)
    // await wp.clickOnCRMSFA()

    // let hp = new HomePage(page)
    // await hp.clickOnLeads()

    // let lep = new LeadPage(page)
    // await lep.clickOnCreateLeadTab()

    // let cl = new CreateLeadPage(page)
    // await cl.EnterMandatorydata()
    // await cl.clickOnCreateLeadButton()

    // let vp = new viewLeadPage(page)
    // await vp.verifyLead()