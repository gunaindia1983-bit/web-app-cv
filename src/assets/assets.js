import Adorn from "./Adorn.png";
import annaUniversity from "./anna-university.jpg";
import Azure from "./Azure.png";
import bdo from "./bdo.jpeg";
import Bell from "./Bell.png";
import Catalog from "./Catalog.png";
import databricks from "./databricks.png";
import elg from "./elg.jpeg";
import hero from "./hero.png";
import IBM_DataStage from "./IBM_DataStage.png";
import Invite from "./Invite.pdf";
import Layers from "./Layers.png";
import lti from "./lti.png";
import mongodb from "./mongodb.svg";
import nebula from "./nebula.jpeg";
import profile from "./profile.jpg";
import PythonEmblem from "./Python-Emblem.png";
import Qlik from "./Qlik.png";
import react from "./react.webp";
import sample_pic from "./sample_pic.png";
import SAS from "./SAS.png";
import sql from "./sql.jpg";
import tableau from "./tableau.jpg";
import vite from "./vite.svg";
import waterloo from "./waterloo.png";
import fitness from "./fitness.jpeg";
import food_delivery from "./food_delivery.jpg";
import shellScript from "./shell-script.png";
import sentiment from "./sentiment.jpeg";
import Resume from "./Resume.pdf";

import React from "react";

export const assets = {
  Adorn,
  annaUniversity,
  Azure,
  bdo,
  Bell,
  Catalog,
  databricks,
  elg,
  hero,
  IBM_DataStage,
  Invite,
  Layers,
  lti,
  nebula,
  profile,
  PythonEmblem,
  Qlik,
  react,
  sample_pic,
  SAS,
  sql,
  vite,
  waterloo,
  fitness,
  food_delivery,
  tableau,
  mongodb,
  shellScript,
  sentiment,
  Resume,
};

export const Introduction =
  "Over Ten years of experience in design, implementation and maintenance of Analytics, Data science, Business Intelligence and Data warehouse solutions.\n\nLeveraged Microsoft Azure Cloud for Data Integration and Data Science projects to successfully provide end-to-end business solutions to clients.Demonstrated coding skills using Python, JavaScript and Shell scripting along with concepts of Data Structures. \n\nGained experience in analyzing and designing financial reports and dashboards using Qlikview, Microstrategy, Tableau and PowerBI. Experience in using Azure cloud platform for Data Integration and Machine Learning.";

export const DataSkills = [
  "Data Analyst",
  "Datawarehouse Developer",
  "BI Reporting",
  "Machine Learning",
  "SQL Developer",
  "Frontend development",
  "Unix Shell Scripting",
  "Crontab scheduling",
  "Backend Development",
];

export const experienceData = [
  {
    company: "Essex Lake Group",
    position: "ADG Manage",
    duration: "Nov 21 - Present",
    icon: assets.elg,
    description:
      "• Responsible for managing the ADG team and overseeing the development of data analytics solutions for clients. \n• Collaborate with cross-functional teams to ensure successful project delivery and client satisfaction. \n• Manage the weekly and the monthly reporting needs for decision making. \n• Handle end to endData Integration, deployment abd report large volume of data.",
  },
  {
    company: "Bell Canada",
    position: "Business Intelligence Developer",
    duration: "Jun 20 - Aug 21",
    icon: assets.Bell,
    description:
      "• Responsible for data integration, data cleaning and data wrangling using SAS Enterprise guide and Teradata. \n• Work closely with reporting team to understand the data requirements and build ODS.\n• Extract data from Hadoop using Hive-SQL and prepare Enterprise Data warehouse",
  },
  {
    company: "BDO Canada",
    position: "Data Analytics Consultant",
    duration: "Jun 19 - Mar 20",
    icon: assets.bdo,
    description:
      "• Handled end to end Microsoft Azure Cloud solutions from procurement, administration, logging, analytics to advising clients on the best cost pricing strategies. \n • Experience using Azure Cloud services such as Data Factory, Data lake analytics, Databrics and Logic Apps. \n• Experience using Git to maintain versioning of Azure Datafactory jobs.\n• Leveraged Cloud ETL tool such as Azure Data Factory for data migration.\n• Designed dashboards using PowerBI to perform real time analytics for Live-streaming data and Data narration.\n• Implemented Machine Learning solutions using Time-series models such as Facebook Prophet to detect Tax suppression.\n• Developed an AI web application using React JavaScript and Python Flask  that invokes a tuned Machine Learning model to demonstrate Tax suppression analysis in real-time.\n• Illustrated coding skills by automating the procurement of Azure components using Windows PowerShell",
  },
  {
    company: "Nebula Controls",
    position: "Web Developer",
    duration: "Feb 19 - Apr 19",
    icon: assets.nebula,
    description:
      "• Developed and designed dashboard page and charts for Nebula Green house controls Website using React JavaScript, CSS and HTML5. \n• Worked with REST API to access Internet Of Things (IOT) parameters to implement real time control of sensors through cloud application.",
  },
  {
    company: "Bell Canada",
    position: "Data Engineer, Coop",
    duration: "May 18 - Dec 18",
    icon: assets.Bell,
    description:
      "• Collaborated with various stakeholders to gather requirements and was responsible for delivering quality data for their analysis.\n• Optimized Teradata SQL queries to reduce data skewing and to improve the performance of the database.\n• Gained hands-on experience in developing SAS ETL jobs to load data into Teradata from different sources.\n• Developed ETL code to process flat files and CSV files into Teradata.\n•Experience in handling agile tasks by using project management tool such as Jira",
  },
  {
    company: "LTI Mindtree",
    position: "Data Warehousing Developer",
    duration: "May 14 - Aug 17",
    icon: assets.lti,
    description:
      "• Performed SDLC cycle of Data Integration, Unit testing, System Integration testing, Implementation, Maintenance and Performance tuning of ETL Jobs using IBM Infosphere Datastage.\n• Experience in developing, deploying and maintaining financial dashboard and reports using Microstrategy.\n• Analyzed the feasibility of ETL servers and database servers; facilitated ETL tool migration and successfully migrated IBM Datastage from version 8.5 to 11.5.\n• Collaborated with DBA to migrated ETL and database components from Unix server to Linux server.\n• Implemented Near Real Time(NRT) script in Unix as part of automating the batch loads to complete the ETL jobs while working at L&T Infotech.\n• Demonstrated SQL skills in creating and maintaining Tables, Primary keys, Views, Indexes and Label Based Access Control (LBAC) using DB2 database.\n• Demonstrated excellent communication and leadership skills by provide Knowledge Transfer(KT) to members in my project",
  },
];

export const projects = [
  {
    name: "Fibit",
    icon: assets.fitness,
    description:
      "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time.",
    link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4",
  },
  {
    name: "FooDelicious",
    icon: assets.food_delivery,
    description:
      "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
    link: "https://delipvery-app-frontend.onrender.com",
  },
  {
    name: "Customer Sentiment",
    icon: assets.sentiment,
    description:
      "Uses the real-time customer feedback to analyze the customer's sentiment by categorizinig the sentiments and rating them.",
    link: "https://delivery-app-admin-zbxi.onrender.com",
  },
];

export const education = [
  {
    college: "University of Waterloo",
    degree: "Masters in Management Sciences",
    year: "Sep 17 - Apr 19",
    country: "Canada",
    icon: assets.waterloo,
    description:
      "Management sciences is a broad interdisciplinary study of problem solving and decision making in organizations. It uses a combination of analytical models, data science, and behavioral sciences to address societies' most complex problems.\n• Improved my knowledge on basic statistics, sampling and regression models by taking “MSCI 609: Quantitative Data Analysis”.\n• Gained knowledge on optimization,linear modeling, Integer Modeling, Simplex method, Sensitivity analysis, Transportation, Project Management, and decision trees through MSCI- 603: “Operation Research”",
  },
  {
    college: "University of Waterloo",
    degree: "Graduate Diploma in Data Analytics",
    year: "Sep 17 - Apr 19",
    country: "Canada",
    icon: assets.waterloo,
    description:
      "• The Graduate Diploma in Data Analytics (GDDA) helps to analyze data in order to increase organisations’ efficiency and profitability.\n• GDDA improves the knowledge in different streams of data analysis such as Statistics, Applied Machine Learning, Operations Research and Quantitative data Analysis ",
  },
  {
    college: "Anna University",
    degree: "Electronics and Instrumentation Engg. ",
    year: "Jun 10 - Apr 14",
    country: "India",
    icon: assets.annaUniversity,
    description:
      "• Studied the fundamentals of Electronics by taking up courses such as Electronic Circuits. \n• Instrumentaion and sensors are the base for IOT projects which capture real time data for monitoring safety and automating the plant operations. ",
  },
];
