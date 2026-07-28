namespace hospital;

using { cuid, managed } from '@sap/cds/common';

entity Patients : cuid, managed {

    patientId : String(10);
    firstName : String(50);
    lastName  : String(50);
    age        : Integer;
    gender     : String(10);
    disease    : String(100);
    doctor     : String(100);
    phone      : String(15);

}