CREATE DATABASE trabajo_practico_backend;

USE trabajo_practico_backend;

CREATE TABLE users (
  id VARCHAR(255) PRIMARY KEY,
  username VARCHAR(255),
  email VARCHAR(255),
  password VARCHAR(255)
);