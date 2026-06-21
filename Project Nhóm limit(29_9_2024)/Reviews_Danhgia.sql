create table Reviews (
	id int primary key identity(1,1),
	customer_id int foreign key references Customers(id),
	product_id int foreign key references Products(id),
	rating int check (rating between 1 and 5),
	comment nvarchar(max),
	create_at datetime default getdate()
);