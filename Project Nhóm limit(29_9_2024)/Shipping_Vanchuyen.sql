create table Shipping(
	id int primary key identity(1,1),
	order_id int foreign key references Orders(id),
	shipping_address nvarchar(255),
	shipping_status nvarchar(50),
	shipping_date datetime default getdate()
);