// // const express = require("express");
// // const connectDB = require("./db/db_connection");
// // const Employee = require("./models/employeeModel");
// // const app = express();

// // connectDB();

// // const getEmployee = async () => {
// //   const employees = await Employee.find();
// //   console.log("Employee Data is ", employees);
// // };


// // const updataData = async (id, updatedData) => {
// //   const result = await Employee.updateOne({ _id: id }, { $set: updatedData });
// //   console.log(
// //     result.modifiedCount === 0
// //       ? `No Updation in Data of employee ${id}`
// //       : "Updated employeee Data is : ", result
// //   );
// // };

// // const deleteEmployee = async (id) => {
// //   await Employee.findByIdAndDelete(id);
// //   console.log(`Employee having ${id} has been deleted`);
// // };

// // const main = async  ()=>{
// //     await getEmployee();

// //     const employeeID = "6b0931d44c243f040cf9444e";
// //     const updatedData = {
// //         designation : "HR",
// //         department : "DEV"
// //     }

// //     await updataData(employeeID,updatedData)
// //     await getEmployee(employeeID);

// //     await deleteEmployee(employeeID)
// //     await getEmployee();
// // } 

// // main();

// // app.listen(2000,()=>{
// //     console.log("Server is Running at port no # 2000");
    
// //     })

// const express = require("express");
// const connectDB = require("./db/db_connection");
// const Employee = require("./models/employeeModel");
// const app = express();

// const getEmployee = async () => {
//   const employees = await Employee.find();
//   console.log("Employee Data is ", employees);
// };

// const updataData = async (id, updatedData) => {
//   const result = await Employee.updateOne({ _id: id }, { $set: updatedData });
//   console.log(
//     result.modifiedCount === 0
//       ? `No Updation in Data of employee ${id}`
//       : "Updated employeee Data is : ",
//     result
//   );
// };

// const deleteEmployee = async (id) => {
//   await Employee.findByIdAndDelete(id);
//   console.log(`Employee having ${id} has been deleted`);
// };

// const main = async () => {
//   await connectDB();
//   await getEmployee();

// //   const employeeID = "6b0931d44c243f040cf9444e";
//      const employeeID = "6b09339432fae8d5a2371615";
//   const updatedData = {
//     designation: "HR",
//     department: "DEV",
//   };

//   await updataData(employeeID, updatedData);
//   await getEmployee(employeeID);

//   await deleteEmployee(employeeID);
//   await getEmployee();
// };

// main();

// app.listen(2000, () => {
//   console.log("Server is Running at port no # 2000");
// });


const express = require("express");
const connectDB = require("./db/db_connection");
const Employee = require("./models/employeeModel");
const app = express();

const getEmployee = async (id) => {
  const employee = await Employee.findById(id);
  console.log("Employee Data is ", employee);
};

const updataData = async (id, updatedData) => {
  const result = await Employee.updateOne({ _id: id }, { $set: updatedData });
  console.log(
    result.modifiedCount === 0
      ? `No Updation in Data of employee ${id}`
      : "Updated employeee Data is : ",
    result
  );
};

const deleteEmployee = async (id) => {
  await Employee.findByIdAndDelete(id);
  console.log(`Employee having ${id} has been deleted`);
};

const main = async () => {
  await connectDB();


// await Employee.deleteMany({}); for deleting all the records

// For creating record
// const created = await Employee.create({
//   name: "Irtiza Khan",
//   email: "irtiza@gmail.com",
//   designation: "AI Engineer"
// });
// console.log("New ID is:", created._id);


  const employeeID = "6b096fd46e083ec51e10a264";
  const updatedData = {
    designation: "HR",
    department: "DEV",
  };

  await getEmployee(employeeID);
  await updataData(employeeID, updatedData);
  await getEmployee(employeeID);

//   await deleteEmployee(employeeID);
//   await getEmployee(employeeID);
};

main();

app.listen(2000, () => {
  console.log("Server is Running at port no # 2000");
});