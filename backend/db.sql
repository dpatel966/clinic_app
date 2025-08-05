CREATE DATABASE cbskilltest;

CREATE TABLE cbskilltest.course (
  course_id int AUTO_INCREMENT,
  course_title varchar(100) NOT NULL UNIQUE,
  description varchar(500),
  active_status boolean default true,
  PRIMARY KEY(course_id)  
);
   

CREATE TABLE cbskilltest.module (
  module_id int AUTO_INCREMENT ,
  module_title varchar(100) NOT NULL UNIQUE,
  description varchar(500),
  active_status boolean default true,
  PRIMARY KEY(module_id)  
);


CREATE TABLE cbskilltest.course_modules (
  course_module_id int AUTO_INCREMENT ,
  course int NOT NULL,
  module int NOT NULL,
  PRIMARY KEY(course_module_id),
  FOREIGN KEY (course) REFERENCES course(course_id),
  FOREIGN KEY (module) REFERENCES module(module_id)
);

CREATE TABLE cbskilltest.questions(
  ques_id int AUTO_INCREMENT,
  moduleId int NOT NULL,
  quesLevel int, 
  question varchar(1000) NOT NULL,
  option1  varchar(500) ,
  option2  varchar(500),
  option3  varchar(500),
  option4  varchar(500),
  answer varchar(500) NOT NULL,
  active_status boolean default true,
  PRIMARY KEY(ques_id),
  FOREIGN KEY (moduleId) REFERENCES module(module_id)
);


CREATE TABLE cbskilltest.user(
userid int AUTO_INCREMENT,
name varchar(100) NOT NULL,
education varchar(100) NOT NULL,
contact varchar(15) NOT NULL,
email varchar(100) NOT NULL,
password varchar(50) NOT NULL,
role varchar(20) NOT NULL DEFAULT 'student',
PRIMARY KEY(userid),
UNIQUE KEY (email)
); 

CREATE TABLE cbskilltest.test(
testid int AUTO_INCREMENT ,
userid int  NOT NULL,
moduleId int NOT NULL,
quesLevel int NOT NULL,
totalQ int(11) DEFAULT NULL,
date DATE,
PRIMARY KEY (testid),
FOREIGN KEY (userid) REFERENCES user(userid),
FOREIGN KEY (moduleId) REFERENCES module(module_id)


);

CREATE TABLE cbskilltest.testAnswers(
testansid int AUTO_INCREMENT ,
userid int  NOT NULL,
testid int NOT NULL ,
ques_id int  NOT NULL,
answer varchar(500) NOT NULL,
correctAns VARCHAR(5) NOT NULL,
isright boolean default true,
totalQ int(11) DEFAULT NULL,
PRIMARY KEY (testansid),
FOREIGN KEY (userid) REFERENCES user(userid),
FOREIGN KEY (testid) REFERENCES test(testid),
FOREIGN KEY (ques_id) REFERENCES questions(ques_id)

);

CREATE TABLE cbskilltest.admin(
  adminid int AUTO_INCREMENT,
  
email varchar(100) NOT NULL,
password varchar(20) NOT NULL,
PRIMARY KEY(adminid),
UNIQUE KEY (email)
); 
