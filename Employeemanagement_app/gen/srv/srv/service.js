const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Employees } = this.entities;
// get total employee
    this.on('getTotalEmployees', async () => {

        const employees = await SELECT.from(Employees);

        return employees.length;
    });
// get employee salary by id
    this.on('getEmployeeSalary', async (req) => {

        const { empId } = req.data;

        const employee = await SELECT.one
            .from(Employees)
            .where({ ID: empId });

        if (!employee) {

            return 'Employee Not Found';
        }

        return employee.Salary;
    });
// get employees by department
    this.on('getEmployeesByDepartment', async (req) => {

    const { dept } = req.data;

    const employees = await SELECT.from(Employees)
        .where({ Department: dept });

    return employees;
});
// get active employees
this.on('getActiveEmployees', async () => {

    const employees = await SELECT.from(Employees)
        .where({ Status: 'Active' });

    return employees;
});
// get employee leave balance by id
this.on('checkLeaveBalance', async (req) => {

    const { empId } = req.data;

    const employee = await SELECT.one
        .from(Employees)
        .where({ ID: empId });

    if (!employee) {

        return 'Employee Not Found';
    }

    return employee.LeaveBalance;
});

//Actions update employee status
this.on('increaseSalary', async (req) => {

    const { empId, amount } = req.data;

    const employee = await SELECT.one
        .from(Employees)
        .where({ ID: empId });

    if (!employee) {

        return 'Employee Not Found';
    }

    // Convert to numbers

    const currentSalary = Number(employee.Salary);

    const increaseAmount = Number(amount);

    const updatedSalary = currentSalary + increaseAmount;

    await UPDATE(Employees)
        .set({
            Salary: updatedSalary
        })
        .where({ ID: empId });

    return 'Salary Increased Successfully';
});
// Action to request leave

this.on('requestLeave', async (req) => {

    const { empId, days } = req.data;

    const employee = await SELECT.one
        .from(Employees)
        .where({ ID: empId });

    if (!employee) {

        return 'Employee Not Found';
    }

    const currentLeaveBalance = Number(employee.LeaveBalance);

    if (currentLeaveBalance < days) {

        return 'Insufficient Leave Balance';
    }

    const updatedLeaveBalance = currentLeaveBalance - days;

    await UPDATE(Employees)
        .set({
            LeaveBalance: updatedLeaveBalance
        })
        .where({ ID: empId });

    return 'Leave Requested Successfully';
});
// Action to change employee status

this.on('changeEmployeeStatus', async (req) => {
    
   const { empId, newStatus } = req.data;

   const employee = await SELECT.one
        .from(Employees)
        .where({ ID: empId });
    if (!employee) {

        return 'Employee Not Found';
    }

    await UPDATE(Employees)
        .set({
            Status: newStatus
        })
        .where({ ID: empId });

    return 'Employee Status Updated Successfully';  
});
// Action to transfer employee department

this.on('transferDepartment', async (req) => {

    const { empId, newDepartment } = req.data;

    const employee = await SELECT.one
        .from(Employees)
        .where({ ID: empId });

    if (!employee) {

        return 'Employee Not Found';
    }

    await UPDATE(Employees)
        .set({
            Department: newDepartment
        })
        .where({ ID: empId });

    return 'Employee Transferred Successfully'; 
});
// Action to delete inactive employees

this.on('deleteInactiveEmployees', async () => {

    const result = await DELETE.from(Employees)
        .where({ Status: 'Inactive' });

    return `${result} Inactive Employees Deleted Successfully`;
});


});