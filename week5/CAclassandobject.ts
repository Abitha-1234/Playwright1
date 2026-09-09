class Student{
        studentName:string;
        course:string;
        constructor(name:string,coursename:string){
            this.studentName= name;
            this.course= coursename;
        }
 displayDetails(){
 console.log(`Student Name:${this.studentName}`);
 console.log(`course:${this.course}`);
 }
}
const student1=new Student("Hari", "Playwright with TypeScript ");
const student2=new Student("Ram","Selenium with Java");
student1.displayDetails();
student2.displayDetails();