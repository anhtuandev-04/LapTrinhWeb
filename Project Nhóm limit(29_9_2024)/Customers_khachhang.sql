create table Customers (
	id int primary key identity(1,1),
	first_name nvarchar(255) not null,
	last_name nvarchar(255) not null,
	email nvarchar(255) not null unique,
	phone nvarchar(20),
	address nvarchar(255),
	create_at datetime default getdate()
);