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
    offerLetter         : LargeBinary not null;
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

    locationName : String(100) not null;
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