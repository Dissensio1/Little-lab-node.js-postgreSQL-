CREATE TABLE Clothetype
(
	Id SERIAL PRIMARY KEY,
	Clothetype VARCHAR(20) UNIQUE
);
CREATE TABLE Accessorytype
(
	Id SERIAL PRIMARY KEY,
	Accessorytype VARCHAR(20) UNIQUE
);
CREATE TABLE Collection
(
	Id Serial PRIMARY KEY,
	Collection VARCHAR(30) UNIQUE
);
CREATE TABLE Itemsize
(
	Id SERIAL PRIMARY KEY,
	Itemsize VARCHAR(5) UNIQUE
);
CREATE TABLE Fittype
(
	Id SERIAL PRIMARY KEY,
	Fittype VARCHAR(20) UNIQUE
);
CREATE TABLE Clothes
(
	Id SERIAL PRIMARY KEY,
	Clothetype VARCHAR(20),
	Accessorytype VARCHAR(20),
	Collection VARCHAR(30),
	Itemsize VARCHAR(5),
	Fittype VARCHAR(20),
	Itemname VARCHAR(50) NOT NULL,
	Images TEXT,
	Price REAL NOT NULL,
	Instock BOOLEAN,
	Description TEXT,
	FOREIGN KEY (Clothetype) REFERENCES Clothetype(Clothetype) ON DELETE SET DEFAULT,
	FOREIGN KEY (Accessorytype) REFERENCES Accessorytype(Accessorytype) ON DELETE SET DEFAULT,
	FOREIGN KEY (Collection) REFERENCES Collection(Collection) ON DELETE SET DEFAULT,
	FOREIGN KEY (Itemsize) REFERENCES Itemsize(Itemsize) ON DELETE SET DEFAULT,
	FOREIGN KEY (Fittype) REFERENCES Fittype(Fittype) ON DELETE SET DEFAULT
);