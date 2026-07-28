namespace hospital;

using { cuid, managed } from '@sap/cds/common';

entity Patients : cuid, managed {

    name     : String(100);

    age      : Integer;

    gender   : String(20);

    disease  : String(100);

}