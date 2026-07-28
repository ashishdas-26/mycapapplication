
CREATE TABLE employee_management_Employees (
  ID NVARCHAR(36) NOT NULL,
  createdAt TIMESTAMP_TEXT,
  createdBy NVARCHAR(255),
  modifiedAt TIMESTAMP_TEXT,
  modifiedBy NVARCHAR(255),
  email NVARCHAR(150) NOT NULL,
  phone NVARCHAR(20) NOT NULL,
  firstName NVARCHAR(100) NOT NULL,
  lastName NVARCHAR(100) NOT NULL,
  officialEmail NVARCHAR(100) NOT NULL,
  aadharNo NVARCHAR(20) NOT NULL,
  panNumber NVARCHAR(20) NOT NULL,
  photo BLOB,
  experience NVARCHAR(100),
  sourceOfHire NVARCHAR(100),
  skillSet NVARCHAR(100),
  highestQualification NVARCHAR(100),
  currentSalary DECIMAL(15, 2),
  offerLetter BLOB,
  joiningDate DATE_TEXT NOT NULL,
  department_ID NVARCHAR(36),
  designation_ID NVARCHAR(36),
  location_ID NVARCHAR(36),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Departments (
  ID NVARCHAR(36) NOT NULL,
  departmentName NVARCHAR(100) NOT NULL,
  description NVARCHAR(255),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Designations (
  ID NVARCHAR(36) NOT NULL,
  designationName NVARCHAR(100) NOT NULL,
  description NVARCHAR(255),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Locations (
  ID NVARCHAR(36) NOT NULL,
  locationName NVARCHAR(100),
  city NVARCHAR(100),
  state NVARCHAR(100),
  country NVARCHAR(100),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Addresses (
  ID NVARCHAR(36) NOT NULL,
  employee_ID NVARCHAR(36) NOT NULL,
  addressLine1 NVARCHAR(100) NOT NULL,
  addressLine2 NVARCHAR(100),
  city NVARCHAR(100) NOT NULL,
  state NVARCHAR(100) NOT NULL,
  country NVARCHAR(100) NOT NULL,
  postalCode NVARCHAR(10) NOT NULL,
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_EducationalDetails (
  ID NVARCHAR(36) NOT NULL,
  employee_ID NVARCHAR(36) NOT NULL,
  institution NVARCHAR(100) NOT NULL,
  degree NVARCHAR(100) NOT NULL,
  fieldOfStudy NVARCHAR(100) NOT NULL,
  completionDate DATE_TEXT,
  notes NCLOB,
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_ExperienceDetails (
  ID NVARCHAR(36) NOT NULL,
  employee_ID NVARCHAR(36) NOT NULL,
  occupation NVARCHAR(100),
  company NVARCHAR(100),
  summary NVARCHAR(200),
  duration NVARCHAR(100),
  status NVARCHAR(100),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_LeaveRequests (
  ID NVARCHAR(36) NOT NULL,
  createdAt TIMESTAMP_TEXT,
  createdBy NVARCHAR(255),
  modifiedAt TIMESTAMP_TEXT,
  modifiedBy NVARCHAR(255),
  employee_ID NVARCHAR(36),
  employeeId NVARCHAR(20) NOT NULL,
  employeeName NVARCHAR(100) NOT NULL,
  leaveType NVARCHAR(50) NOT NULL,
  fromDate DATE_TEXT NOT NULL,
  toDate DATE_TEXT NOT NULL,
  halfDay BOOLEAN DEFAULT FALSE,
  numberOfDays DECIMAL(4, 1),
  reason NCLOB,
  emergencyContact NVARCHAR(20),
  status NVARCHAR(20) DEFAULT 'Pending',
  approvedBy NVARCHAR(100),
  approvedDate DATETIME_TEXT,
  rejectionReason NCLOB,
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Tasks (
  ID NVARCHAR(36) NOT NULL,
  createdAt TIMESTAMP_TEXT,
  createdBy NVARCHAR(255),
  modifiedAt TIMESTAMP_TEXT,
  modifiedBy NVARCHAR(255),
  employee_ID NVARCHAR(36),
  projectName NVARCHAR(150) NOT NULL,
  taskDetails NCLOB,
  assignedDate DATE_TEXT,
  dueDate DATE_TEXT,
  priority NVARCHAR(20),
  status NVARCHAR(30),
  assignedBy NVARCHAR(100),
  closeTask BOOLEAN DEFAULT FALSE,
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Holidays (
  ID NVARCHAR(36) NOT NULL,
  holidayName NVARCHAR(100) NOT NULL,
  holidayDate DATE_TEXT NOT NULL,
  description NVARCHAR(255),
  holidayType NVARCHAR(50),
  PRIMARY KEY(ID)
);

CREATE TABLE employee_management_Users (
  ID NVARCHAR(36) NOT NULL,
  username NVARCHAR(100),
  password NVARCHAR(255),
  fullName NVARCHAR(150),
  email NVARCHAR(150),
  role NVARCHAR(30),
  isActive BOOLEAN DEFAULT TRUE,
  PRIMARY KEY(ID)
);

