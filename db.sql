CREATE DATABASE belajar_api;

\c belajar_api;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
);