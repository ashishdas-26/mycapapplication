namespace employee.management;

using { cuid, managed } from '@sap/cds/common';

entity Employees : cuid, managed {

    // Employee Information
    email               : String(150) not null;
    phone               : String(20) not null;
    firstName           : String(100) not null;
    lastName            : String(100) not null;
    officialEmail       : String(100) not null;
    aadharNo            : String(20) not null;
    panNumber           : String(20) not null;
    photo               : LargeBinary;

    // Professional Details
    experience          : String(100);
    sourceOfHire        : String(100);
    skillSet            : String(100);
    highestQualification: String(100);
    currentSalary       : Decimal(15,2);
    offerLetter         : LargeBinary;
    joiningDate         : Date not null;

    // Associations
    department          : Association to Departments;
    designation         : Association to Designations;
    location            : Association to Locations;

    // Compositions
    address             : Composition of one Addresses
                            on address.employee = $self;

    educationalDetails  : Composition of many EducationalDetails
                            on educationalDetails.employee = $self;

    experienceDetails   : Composition of many ExperienceDetails
                            on experienceDetails.employee = $self;

    leaveRequests       : Composition of many LeaveRequests
                            on leaveRequests.employee = $self;

    tasks               : Composition of many Tasks
                            on tasks.employee = $self;                        
}


entity Departments : cuid {

    departmentName : String(100) not null;
    description    : String(255);

    employees      : Association to many Employees
                        on employees.department = $self;
}


entity Designations : cuid {

    designationName : String(100) not null;
    description     : String(255);

    employees       : Association to many Employees
                        on employees.designation = $self;
}


entity Locations : cuid {

    locationName : String(100);
    city         : String(100);
    state        : String(100);
    country      : String(100);

    employees    : Association to many Employees
                     on employees.location = $self;
}


entity Addresses : cuid {

    employee      : Association to Employees not null;

    addressLine1  : String(100) not null;
    addressLine2  : String(100);
    city          : String(100) not null;
    state         : String(100) not null;
    country       : String(100) not null;
    postalCode    : String(10) not null;
}


entity EducationalDetails : cuid {

    employee       : Association to Employees not null;

    institution    : String(100) not null;
    degree         : String(100) not null;
    fieldOfStudy   : String(100) not null;
    completionDate : Date;
    notes          : LargeString;
}


entity ExperienceDetails : cuid {

    employee   : Association to Employees not null;

    occupation : String(100);
    company    : String(100);
    summary    : String(200);
    duration   : String(100);
    status     : String(100);
}


entity Holidays : cuid {

    holidayName : String(100) not null;
    holidayDate : Date not null;
    description : String(255);
    holidayType : String(50);
}


/* ==============================
   Leave Management
================================ */

entity LeaveRequests : cuid, managed {

    // Employee Reference
    employee : Association to Employees;

    // Additional Employee Details
    employeeId         : String(20) not null;
    employeeName       : String(100) not null;

    // Leave Information
    leaveType          : String(50) not null;
    fromDate           : Date not null;
    toDate             : Date not null;
    halfDay            : Boolean default false;

    numberOfDays       : Decimal(4,1);

    // Remarks
    reason             : LargeString;

    // Contact Details
    emergencyContact   : String(20);

    // Workflow Status
    status : String(20) default 'Pending';

    // Approval Details
    approvedBy         : String(100);
    approvedDate       : DateTime;
    rejectionReason    : LargeString;
}

entity Tasks : cuid, managed {

    employee : Association to Employees;

    projectName    : String(150) not null;

    taskDetails    : LargeString;

    assignedDate   : Date;

    dueDate        : Date;

    priority       : String(20);

    status         : String(30);

    assignedBy     : String(100);

    closeTask      : Boolean default false;

}
entity Users : cuid {

    username    : String(100);
    password    : String(255);
    fullName    : String(150);
    email       : String(150);

    role        : String(30);

    isActive    : Boolean default true;

}
