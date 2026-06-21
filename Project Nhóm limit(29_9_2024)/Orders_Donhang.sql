create table Orders (
	id int primary key identity(1,1),
	customers_id int foreign key references Customers(id),
	order_date datetime default getdate(),
	status nvarchar(50),
	total_price decimal(18,2) not null
);