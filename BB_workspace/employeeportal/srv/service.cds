using {employee.management as db} from '../db/schema';

service EmployeeService {

    entity Employees           as projection on db.Employees;
    entity Addresses           as projection on db.Addresses;
    entity EducationalDetails  as projection on db.EducationalDetails;
    entity ExperienceDetails   as projection on db.ExperienceDetails;

    entity Departments         as projection on db.Departments;
    entity Designations        as projection on db.Designations;
    entity Locations           as projection on db.Locations;

    entity Holidays            as projection on db.Holidays;

    entity LeaveRequests       as projection on db.LeaveRequests;
    entity Tasks               as projection on db.Tasks;
    entity Users               as projection on db.Users;

     action login(
        username : String,
        password : String
    ) returns {
        success : Boolean;
        token : String;
        message : String;
    };
}