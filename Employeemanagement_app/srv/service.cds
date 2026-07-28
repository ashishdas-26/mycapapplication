using hospital from '../db/schema';

service HospitalService {

    entity Patients as projection on hospital.Patients;

}